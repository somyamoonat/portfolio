export function getStoredTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

export function applyTheme(nextTheme: "light" | "dark") {
  localStorage.setItem("theme", nextTheme);
  document.documentElement.setAttribute("data-theme", nextTheme);
  if (nextTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

interface TransitionView {
  ready: Promise<void>;
  finished: Promise<void>;
}

export function switchThemeWithAnimation(coords?: { x: number; y: number }) {
  if (typeof document === "undefined") return;

  const currentTheme = getStoredTheme();
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const docWithTransition = document as unknown as {
    startViewTransition?: (cb: () => void) => TransitionView;
  };

  // Modern browser View Transition circular ripple reveal
  if (typeof docWithTransition.startViewTransition === "function" && !prefersReduced) {
    const x = coords?.x ?? window.innerWidth / 2;
    const y = coords?.y ?? window.innerHeight / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = docWithTransition.startViewTransition(() => {
      applyTheme(nextTheme);
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];

      document.documentElement.animate(
        {
          clipPath,
        },
        {
          duration: 520,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
    return;
  }

  // Graceful fallback: buttery smooth CSS token transitions
  document.documentElement.classList.add("theme-transitioning");
  applyTheme(nextTheme);
  setTimeout(() => {
    document.documentElement.classList.remove("theme-transitioning");
  }, 450);
}
