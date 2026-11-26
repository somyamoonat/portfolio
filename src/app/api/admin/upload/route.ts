import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";
import { revalidatePath } from "next/cache";

const ADMIN_PIN = process.env.ADMIN_PIN;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_OWNER = process.env.GITHUB_OWNER || "somyamoonat";
const GITHUB_REPO = process.env.GITHUB_REPO || "portfolio";
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || "main";

function verifyAuth(request: Request, pinFromForm?: string | null): boolean {
  if (!ADMIN_PIN) return false;
  const pinHeader = request.headers.get("x-admin-pin");
  return pinHeader === ADMIN_PIN || pinFromForm === ADMIN_PIN;
}

async function getGitHubFileSha(repoPath: string): Promise<string | undefined> {
  if (!GITHUB_TOKEN) return undefined;
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${repoPath}?ref=${GITHUB_BRANCH}`,
      {
        headers: {
          Authorization: `Bearer ${GITHUB_TOKEN}`,
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "Portfolio-Admin-Sync",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return undefined;
    const data = (await res.json()) as { sha?: string };
    return data.sha;
  } catch {
    return undefined;
  }
}

export async function POST(request: Request) {
  try {
    if (!ADMIN_PIN) {
      return NextResponse.json(
        { success: false, error: "Server ADMIN_PIN environment variable is not configured." },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const pin = formData.get("pin") as string | null;

    if (!verifyAuth(request, pin)) {
      return NextResponse.json({ success: false, error: "Unauthorized: Invalid PIN" }, { status: 401 });
    }

    const file = formData.get("file") as File | null;
    const slug = (formData.get("slug") as string | null) || "screenshot";
    const isPortraitTarget = slug === "portrait";

    if (!file) {
      return NextResponse.json({ success: false, error: "No image file provided" }, { status: 400 });
    }

    // Size limit: 10MB raw upload
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "Image file exceeds 10MB limit. Please compress or resize." },
        { status: 400 }
      );
    }

    const rawBytes = await file.arrayBuffer();
    const rawBuffer = Buffer.from(rawBytes);

    let ext = "webp";
    let outputBuffer: Buffer = rawBuffer;
    const mimeType = file.type;
    const nameExt = file.name.split(".").pop()?.toLowerCase();

    if (mimeType === "image/svg+xml" || nameExt === "svg") {
      ext = "svg";
    } else if (mimeType === "image/gif" || nameExt === "gif") {
      ext = "gif";
    } else {
      // Auto-orient, resize sensibly, convert to WebP, and strip all EXIF/GPS metadata
      try {
        outputBuffer = await sharp(rawBuffer)
          .rotate()
          .resize({
            width: isPortraitTarget ? 1200 : 1920,
            withoutEnlargement: true,
          })
          .webp({ quality: 85 })
          .toBuffer();
        ext = "webp";
      } catch {
        if (mimeType === "image/jpeg" || mimeType === "image/jpg") ext = "jpg";
        else if (mimeType === "image/png") ext = "png";
        else if (mimeType === "image/webp") ext = "webp";
      }
    }

    const cleanSlug =
      slug
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 32) || "preview";

    const filename = isPortraitTarget
      ? `portrait.${ext}`
      : `${cleanSlug}-${Date.now()}.${ext}`;
    const publicUrl = isPortraitTarget ? `/${filename}` : `/projects/${filename}`;
    const repoPath = isPortraitTarget ? `public/${filename}` : `public/projects/${filename}`;
    const localDir = isPortraitTarget
      ? path.join(process.cwd(), "public")
      : path.join(process.cwd(), "public", "projects");
    const localFilePath = path.join(localDir, filename);

    // 1. Write locally (for local dev environments)
    try {
      await fs.mkdir(localDir, { recursive: true });
      await fs.writeFile(localFilePath, outputBuffer);
    } catch (fsErr) {
      console.warn("Local filesystem write skipped (serverless environment):", fsErr);
    }

    // 2. Commit directly to GitHub repository (for production persistence)
    let committedToGitHub = false;
    if (GITHUB_TOKEN) {
      try {
        const base64Content = outputBuffer.toString("base64");
        const existingSha = await getGitHubFileSha(repoPath);
        const bodyPayload: Record<string, string> = {
          message: `chore(media): upload ${filename} [via admin]`,
          content: base64Content,
          branch: GITHUB_BRANCH,
        };
        if (existingSha) {
          bodyPayload.sha = existingSha;
        }

        const ghRes = await fetch(
          `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${repoPath}`,
          {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${GITHUB_TOKEN}`,
              Accept: "application/vnd.github.v3+json",
              "Content-Type": "application/json",
              "User-Agent": "Portfolio-Admin-Sync",
            },
            body: JSON.stringify(bodyPayload),
          }
        );

        if (ghRes.ok) {
          committedToGitHub = true;
        } else {
          console.warn("GitHub media upload returned:", ghRes.status, await ghRes.text());
        }
      } catch (ghErr) {
        console.error("Error committing image to GitHub:", ghErr);
      }
    }

    if (isPortraitTarget) {
      revalidatePath("/");
    }

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename,
      committed: committedToGitHub,
    });
  } catch (error) {
    console.error("Error handling image upload:", error);
    return NextResponse.json({ success: false, error: "Failed to process image upload" }, { status: 500 });
  }
}
