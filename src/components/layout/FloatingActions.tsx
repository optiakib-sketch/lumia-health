import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
      setProgress(p);
      setShowTop(h.scrollTop > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 z-50 h-0.5 bg-primary transition-all" style={{ width: `${progress}%` }} />
      <a
        href="https://wa.me/8801700000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 left-6 z-40 grid size-12 place-items-center rounded-full bg-success text-white shadow-xl hover:scale-105 transition-transform"
      >
        <MessageCircle className="size-5" />
      </a>
      <Link
        to="/emergency"
        aria-label="Emergency"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-emergency text-white shadow-xl pl-3 pr-4 py-3 hover:scale-105 transition-transform animate-emergency-blink"
      >
        <Phone className="size-4" />
        <span className="text-sm font-bold">Emergency</span>
      </Link>
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-24 right-6 z-40 grid size-10 place-items-center rounded-full bg-foreground text-white shadow-lg hover:bg-primary transition-colors"
        >
          <ArrowUp className="size-4" />
        </button>
      )}
    </>
  );
}
