"use client";

import { useState, useMemo } from "react";
import { Container, Heading } from "@/components/primitives";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

interface ArchitectureSnippet {
  id: string;
  tabLabel: string;
  project: string;
  system: string;
  language: string;
  telemetry: {
    label: string;
    value: string;
  }[];
  explanation: string;
  code: string;
}

const SNIPPETS: ArchitectureSnippet[] = [
  {
    id: "sign-to-voice",
    tabLabel: "01 / Sign-to-Voice",
    project: "Sign-to-Voice",
    system: "Browser Hand Tracking & Web Speech API",
    language: "javascript",
    telemetry: [
      { label: "Execution", value: "Browser JS + MediaPipe" },
      { label: "Target FPS", value: "30–60 FPS Webcam" },
      { label: "Server Calls", value: "None (on-device)" },
      { label: "Latency", value: "~12ms inference" },
    ],
    explanation:
      "Runs directly in the browser with JavaScript, MediaPipe hand-landmark tracking (21 3D points per hand), and the Web Speech API. Video frames stay local on the device and recognized signs are spoken through window.speechSynthesis without a backend server.",
    code: `// Real-time hand tracking & speech output in the browser (JavaScript)
export function handleLandmarks(landmarks, gestureEngine, speechEngine) {
  const start = performance.now();
  if (!landmarks || landmarks.length === 0) return null;

  // 21 normalized 3D hand landmarks from MediaPipe Hands
  const sign = gestureEngine.classify(landmarks);

  if (sign && sign !== gestureEngine.lastSign) {
    gestureEngine.lastSign = sign;

    // Speak the recognized sign locally via Web Speech API
    const utterance = new SpeechSynthesisUtterance(sign);
    speechEngine.synth?.speak(utterance);

    return { sign, latencyMs: performance.now() - start };
  }

  return null;
}`,
  },
  {
    id: "crochet-diaryy",
    tabLabel: "02 / App Router Webhook",
    project: "The Crochet Diaryy",
    system: "E-Commerce Payment Reconciliation",
    language: "typescript",
    telemetry: [
      { label: "Framework", value: "Next.js 15 App Router" },
      { label: "Database", value: "PostgreSQL / Prisma ORM" },
      { label: "Auth", value: "NextAuth.js v5" },
      { label: "Gateway", value: "Razorpay Webhooks" },
    ],
    explanation:
      "Webhook handler verifying Razorpay HMAC-SHA256 signatures before updating PostgreSQL order states via Prisma and sending confirmation emails through Resend.",
    code: `// app/api/webhooks/razorpay/route.ts
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { sendOrderConfirmationEmail } from "@/lib/email";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");

  // Verify HMAC-SHA256 webhook authenticity
  const expectedSig = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET!)
    .update(rawBody)
    .digest("hex");

  if (signature !== expectedSig) {
    return new Response("Invalid signature", { status: 400 });
  }

  const event = JSON.parse(rawBody);
  if (event.event === "payment.captured") {
    const { order_id, id: payment_id } = event.payload.payment.entity;

    const order = await prisma.order.update({
      where: { razorpayOrderId: order_id },
      data: { status: "PAID", paymentId: payment_id },
    });

    await sendOrderConfirmationEmail(order);
  }

  return Response.json({ received: true });
}`,
  },
  {
    id: "lost-and-found",
    tabLabel: "03 / Campus Lost & Found",
    project: "Campus Lost & Found Portal",
    system: "Supabase Queries & Optimistic Updates",
    language: "typescript",
    telemetry: [
      { label: "Frontend", value: "React 19 + TypeScript" },
      { label: "State", value: "TanStack Query" },
      { label: "Backend", value: "Supabase (RLS)" },
      { label: "UI", value: "Radix + Tailwind v4" },
    ],
    explanation:
      "Filters campus lost-and-found listings in PostgreSQL through Supabase with row-level security, keeping searches fast by status, location, and claim reference code.",
    code: `// src/lib/queries/items.ts
import { supabase } from "@/lib/supabase";

export interface ItemFilters {
  status?: "lost" | "found";
  location?: string;
  query?: string;
}

export async function fetchCampusItems(filters: ItemFilters) {
  let req = supabase
    .from("items")
    .select("id, claim_code, title, category, location, status, photo_url, created_at")
    .order("created_at", { ascending: false });

  if (filters.status) req = req.eq("status", filters.status);
  if (filters.location) req = req.eq("location", filters.location);
  if (filters.query?.trim()) {
    const term = filters.query.trim();
    req = req.or(\`title.ilike.%\${term}%,claim_code.ilike.%\${term}%\`);
  }

  const { data, error } = await req;
  if (error) throw error;
  return data;
}`,
  },
];

type TokenType = "comment" | "string" | "keyword" | "number" | "plain";

const TOKEN_CLASSES: Record<TokenType, string> = {
  comment: "text-text-muted italic",
  string: "text-emerald-700 dark:text-emerald-400",
  keyword: "text-accent font-medium",
  number: "text-amber-700 dark:text-amber-400",
  plain: "text-text-primary",
};

const KEYWORDS = new Set([
  "import",
  "export",
  "from",
  "async",
  "await",
  "function",
  "interface",
  "const",
  "let",
  "return",
  "if",
  "else",
  "new",
  "throw",
  "null",
  "true",
  "false",
]);

function tokenizeLine(line: string): Array<{ type: TokenType; value: string }> {
  const tokens: Array<{ type: TokenType; value: string }> = [];
  const regex =
    /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "plain", value: line.slice(lastIndex, match.index) });
    }

    if (match[1]) {
      tokens.push({ type: "comment", value: match[1] });
    } else if (match[2]) {
      tokens.push({ type: "string", value: match[2] });
    } else if (match[3]) {
      tokens.push({
        type: KEYWORDS.has(match[3]) ? "keyword" : "plain",
        value: match[3],
      });
    } else if (match[4]) {
      tokens.push({ type: "number", value: match[4] });
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: "plain", value: line.slice(lastIndex) });
  }

  return tokens;
}

export function ArchitectureConsole() {
  const [activeTab, setActiveTab] = useState(SNIPPETS[0].id);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const currentSnippet = SNIPPETS.find((s) => s.id === activeTab) || SNIPPETS[0];

  const highlightedLines = useMemo(
    () => currentSnippet.code.split("\n").map((line) => tokenizeLine(line)),
    [currentSnippet.code]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="architecture"
      className="py-12 sm:py-16 border-t border-border-hairline bg-surface/30"
    >
      <Container>
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted mb-2">
                <span className="text-accent font-medium">[ARCH-01]</span>
                <span className="text-border-subtle">/</span>
                <span>System Architecture &amp; Code Patterns</span>
              </div>
              <Heading as="h3" size="lg">
                Under the Hood: Engineering Decisions
              </Heading>
            </div>
            <p className="text-xs font-mono text-text-muted max-w-sm">
              Code snippets showing browser-side hand tracking, payment webhook verification, and campus item search queries.
            </p>
          </div>
        </FadeIn>

        {/* Console Container */}
        <FadeIn delay={0.06}>
          <div className="border border-border-strong bg-surface rounded-xs overflow-hidden shadow-xl">
            {/* Top Bar with System Selector Tabs */}
            <div className="flex flex-wrap items-center justify-between border-b border-border-hairline bg-surface-subtle/70 px-4 py-2 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-1">
                {SNIPPETS.map((snippet) => {
                  const isActive = snippet.id === activeTab;
                  return (
                    <button
                      key={snippet.id}
                      type="button"
                      onClick={() => setActiveTab(snippet.id)}
                      className={`relative px-3 py-1.5 rounded-xs text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        isActive
                          ? "text-text-primary font-medium"
                          : "text-text-muted hover:text-text-primary"
                      }`}
                    >
                      {isActive && !shouldReduceMotion && (
                        <motion.span
                          layoutId="activeSnippetIndicator"
                          className="absolute inset-0 bg-surface border border-border-strong rounded-xs shadow-xs"
                          transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.7 }}
                        />
                      )}
                      {isActive && shouldReduceMotion && (
                        <span className="absolute inset-0 bg-surface border border-border-strong rounded-xs" />
                      )}
                      <span className="relative z-10">{snippet.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Copy Code Button */}
              <div className="flex items-center gap-3 pt-2 sm:pt-0">
                <span className="text-[10px] text-text-muted uppercase tracking-widest hidden md:inline-block">
                  {currentSnippet.language}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono rounded-xs border border-border-subtle bg-surface hover:border-accent hover:text-accent transition-colors inline-flex items-center gap-1 cursor-pointer"
                  title="Copy snippet to clipboard"
                >
                  <span>{copied ? "Copied!" : "Copy Snippet"}</span>
                  <span className="text-text-muted">{copied ? "✓" : "⧉"}</span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSnippet.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Telemetry Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-border-hairline bg-surface-subtle/30 divide-x divide-border-hairline font-mono text-[10px]">
                  {currentSnippet.telemetry.map((t) => (
                    <div key={t.label} className="px-3.5 py-2">
                      <span className="text-text-muted block text-[9px] uppercase tracking-wider">
                        {t.label}
                      </span>
                      <span className="text-text-primary font-medium">{t.value}</span>
                    </div>
                  ))}
                </div>

                {/* Explanation Note */}
                <div className="px-4 py-2.5 border-b border-border-hairline/60 bg-surface text-xs text-text-secondary flex items-start gap-2">
                  <span className="text-accent font-mono text-[11px] shrink-0 mt-0.5">ℹ</span>
                  <p className="leading-relaxed font-sans text-[12px]">{currentSnippet.explanation}</p>
                </div>

                {/* Syntax-Highlighted Code Body with Line Numbers */}
                <div className="relative p-4 sm:p-5 overflow-x-auto bg-canvas font-mono text-xs selection:bg-accent selection:text-on-accent max-h-[380px] overflow-y-auto">
                  <pre className="leading-relaxed">
                    <code>
                      {highlightedLines.map((tokens, lineIdx) => (
                        <div key={lineIdx} className="flex">
                          <span
                            aria-hidden="true"
                            className="w-8 pr-4 text-right select-none text-text-muted/45 tabular-nums shrink-0"
                          >
                            {lineIdx + 1}
                          </span>
                          <span className="whitespace-pre">
                            {tokens.length === 0
                              ? "\n"
                              : tokens.map((tok, tokIdx) => (
                                  <span key={tokIdx} className={TOKEN_CLASSES[tok.type]}>
                                    {tok.value}
                                  </span>
                                ))}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
