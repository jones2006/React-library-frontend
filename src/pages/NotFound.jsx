import React from "react";
import { Link } from "react-router-dom";
import { HiArrowLeft, HiOutlineExclamationTriangle } from "react-icons/hi2";

function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #0d241d 0%, #091a15 45%, #06110e 100%)",
        color: "var(--bp-ink)",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: "var(--bp-accent)", top: "10%", left: "35%" }}
      />

      <div className="relative z-10 text-center max-w-lg">
        {/* Error icon */}
        <div
          className="w-16 h-16 mx-auto mb-7 rounded-2xl flex items-center justify-center border"
          style={{
            background: "var(--bp-accent-dim)",
            borderColor: "var(--bp-line)",
            color: "var(--bp-accent-bright)",
          }}
        >
          <HiOutlineExclamationTriangle size={30} />
        </div>

        {/* 404 */}
        <h1
          className="font-display text-[110px] sm:text-[140px] leading-none font-bold tracking-tighter"
          style={{
            color: "var(--bp-accent)",
            textShadow: "0 0 45px rgba(16,185,129,0.15)",
          }}
        >
          404
        </h1>

        <p
          className="font-mono text-xs tracking-[0.35em] mt-5 uppercase"
          style={{ color: "var(--bp-accent-bright)" }}
        >
          Error // Page Not Found
        </p>

        <h2 className="font-display text-2xl sm:text-3xl font-bold mt-5">
          Lost in the interface?
        </h2>

        <p
          className="font-display text-sm leading-7 mt-4"
          style={{ color: "var(--bp-ink-dim)" }}
        >
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>

        {/* Home button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-9 px-6 py-3 rounded-xl font-display text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
          style={{
            background: "var(--bp-accent)",
            color: "#06110e",
            boxShadow: "0 0 25px rgba(16,185,129,0.15)",
          }}
        >
          <HiArrowLeft size={17} />
          Back to Home
        </Link>

        <p
          className="font-mono text-[10px] tracking-widest mt-12"
          style={{ color: "var(--bp-ink-faint)" }}
        >
          React Component UI Library // SYSTEM ROUTE
          ERROR
        </p>
      </div>
    </div>
  );
}

export default NotFound;
