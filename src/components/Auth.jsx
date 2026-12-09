import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { TbX } from "react-icons/tb";
// import { SiValorant } from "react-icons/si";
import { auth, provider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { ServerUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import "../pages/styles/theme.css";
import { Authsteps } from "../data/homeData";
import { BrandIcon } from "../components/BrandIcon";

// The perforated stub divider — the modal reads like a two-part
// access permit, torn along a dashed seam with punched notches.
const PerfSeam = () => (
  <div
    className="hidden sm:flex flex-col items-center justify-between absolute left-0 top-0 bottom-0 w-px"
    style={{ transform: "translateX(-0.5px)" }}
  >
    <span
      className="w-3 h-3 -ml-1.5 rounded-full flex-shrink-0"
      style={{ background: "var(--bp-bg)" }}
    />
    <div
      className="flex-1 w-px my-1"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, rgba(242,234,217,0.25) 0 6px, transparent 6px 12px)",
      }}
    />
    <span
      className="w-3 h-3 -ml-1.5 rounded-full flex-shrink-0"
      style={{ background: "var(--bp-bg)" }}
    />
  </div>
);

function Auth({ onClose }) {
  const [active, setActive] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    const id = setInterval(
      () => setActive((s) => (s + 1) % Authsteps.length),
      2400,
    );
    return () => clearInterval(id);
  }, []);

  const handleGoogleLogin = async () => {
    try {
      console.log("1. Starting Google login...");

      const response = await signInWithPopup(auth, provider);
      console.log("2. Firebase login successful");

      const firebaseUser = response.user;
      const idToken = await firebaseUser.getIdToken();

      console.log("3. Firebase ID token received");
      console.log("4. Sending request to:", ServerUrl);

      const result = await axios.post(
        `${ServerUrl}/api/auth/googlesignup`,
        { idToken },
        { withCredentials: true },
      );

      console.log("5. Backend login successful:", result.status);

      dispatch(setUserData(result.data.user));
      onClose();
    } catch (error) {
      console.error("Google Login Error:", error);
      console.error("Error code:", error.code);
      console.error("Backend response:", error.response?.data);
      console.error("HTTP status:", error.response?.status);

      dispatch(setUserData(null));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.95, rotate: -0.6 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col sm:flex-row w-full max-w-[880px] max-h-[90vh] overflow-y-auto rounded-[6px] shadow-[0_40px_80px_rgba(0,0,0,0.8)]"
        style={{
          background: "var(--bp-bg)",
          border: "1px solid var(--bp-line)",
          fontFamily: "'IBM Plex Sans', sans-serif",
        }}
      >
        {/* corner brackets — same drafting-frame signature used elsewhere */}
        <span
          className="pointer-events-none absolute -top-px -left-px w-4 h-4 border-t border-l"
          style={{ borderColor: "rgba(16,185,129,0.5)" }}
        />
        <span
          className="pointer-events-none absolute -top-px -right-px w-4 h-4 border-t border-r"
          style={{ borderColor: "rgba(16,185,129,0.5)" }}
        />
        <span
          className="pointer-events-none absolute -bottom-px -left-px w-4 h-4 border-b border-l"
          style={{ borderColor: "rgba(16,185,129,0.5)" }}
        />
        <span
          className="pointer-events-none absolute -bottom-px -right-px w-4 h-4 border-b border-r"
          style={{ borderColor: "rgba(16,185,129,0.5)" }}
        />

        {/* Serial strip — small permit-style annotation along the top */}
        <div
          className="absolute top-0 left-4 sm:left-6 -translate-y-1/2 px-2 py-0.5 text-[9px] font-mono tracking-[2px] uppercase rounded-full"
          style={{
            background: "var(--bp-bg)",
            border: "1px solid var(--bp-line)",
            color: "var(--bp-ink-faint)",
          }}
        >
          Access Permit
        </div>

        {/* Close btn */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-[4px] flex items-center justify-center transition-all cursor-pointer border-none"
          style={{
            background: "rgba(242,234,217,0.05)",
            border: "1px solid var(--bp-line)",
            color: "var(--bp-ink-faint)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "var(--bp-ink)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "var(--bp-ink-faint)";
          }}
        >
          <TbX size={15} />
        </button>

        {/* ── LEFT — process Authsteps, drafted as a specification sheet ── */}
        <div
          className="sm:w-[52%] relative overflow-hidden p-6 sm:p-10"
          style={{
            background:
              "linear-gradient(160deg, var(--bp-bg2) 0%, var(--bp-bg) 100%)",
          }}
        >
          {/* graph-paper texture, consistent with the rest of the app */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
            }}
          />
          <div
            className="absolute -top-16 -right-16 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative flex items-center gap-3 mb-7 sm:mb-9"
          >
            <div
              className="w-9 h-9 rotate-45 rounded-[4px] flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
                boxShadow: "0 0 18px rgba(16,185,129,0.35)",
              }}
            >
              {/* <SiValorant size={15} color="#0a2233" className="-rotate-45" /> */}
              <BrandIcon size={20} color="var(--bp-bg)" />
            </div>
            <span
              className="text-xl font-bold tracking-tight font-display"
              style={{ color: "var(--bp-ink)" }}
            >
              React Component UI Library
            </span>
          </motion.div>

          <p
            className="relative text-[10px] font-semibold tracking-[3px] uppercase mb-4 sm:mb-5 font-mono flex items-center gap-2"
            style={{ color: "var(--bp-blue)" }}
          >
            <span
              className="w-4 h-px"
              style={{ background: "var(--bp-blue)", opacity: 0.5 }}
            />
            How it works
          </p>

          {/* Authsteps — horizontal scroll on mobile, vertical on sm+, tracked along a spec-sheet rail */}
          <div className="relative flex sm:flex-col gap-2 sm:gap-1 overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0 -mx-1 px-1">
            {/* connecting rail for the vertical layout */}
            <div
              className="hidden sm:block absolute left-[17px] top-3 bottom-3 w-px"
              style={{ background: "var(--bp-line)" }}
            />

            {Authsteps.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.07 }}
                className="relative flex-shrink-0 sm:flex-shrink flex items-start gap-3 px-3 py-2.5 rounded-[4px] transition-all duration-300 min-w-[200px] sm:min-w-0"
                style={{
                  background:
                    active === i ? "var(--bp-accent-dim)" : "transparent",
                  border: `1px solid ${active === i ? "rgba(16,185,129,0.28)" : "transparent"}`,
                }}
              >
                <div
                  className="relative min-w-[28px] h-7 rounded-[4px] flex items-center justify-center transition-all duration-300"
                  style={{
                    background:
                      active === i
                        ? "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)"
                        : "var(--bp-blue-dim)",
                    border: `1px solid ${active === i ? "transparent" : "rgba(110,163,194,0.3)"}`,
                  }}
                >
                  <Icon
                    size={13}
                    color={active === i ? "#0a2233" : "var(--bp-blue)"}
                  />
                  {active === i && (
                    <motion.span
                      layoutId="auth-step-ring"
                      className="absolute -inset-1 rounded-[6px] border pointer-events-none"
                      style={{ borderColor: "rgba(16,185,129,0.35)" }}
                    />
                  )}
                </div>
                <div>
                  <p
                    className="text-[12.5px] font-semibold transition-colors duration-300 whitespace-nowrap sm:whitespace-normal font-display"
                    style={{
                      color:
                        active === i ? "var(--bp-ink)" : "var(--bp-ink-dim)",
                    }}
                  >
                    <span
                      className="font-mono text-[10px] mr-1.5 align-middle"
                      style={{ color: "var(--bp-ink-faint)" }}
                    >
                      0{i + 1}
                    </span>
                    {title}
                  </p>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${active === i ? "max-h-8 opacity-100 mt-0.5" : "max-h-0 opacity-0"}`}
                  >
                    <p
                      className="text-[11px] leading-relaxed"
                      style={{ color: "var(--bp-blue)", opacity: 0.7 }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <PerfSeam />

        {/* ── RIGHT — the permit stub itself ── */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="sm:w-[48%] px-6 sm:px-10 py-8 sm:py-12 flex flex-col justify-center items-center relative overflow-hidden"
          style={{ background: "var(--bp-panel)" }}
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 w-full max-w-[280px] sm:max-w-[260px] text-center mx-auto">
            {/* Floating badge — a slow compass-like rotation instead of a plain bob */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 4, 0, -4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-5 sm:mb-6 rounded-2xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(16,185,129,0.18) 0%, var(--bp-panel) 100%)",
                border: "1px solid rgba(52,211,153,0.3)",
                boxShadow: "0 0 24px rgba(16,185,129,0.16)",
              }}
            >
              <BrandIcon size={22} color="#FFFFFF" />
              <svg
                className="absolute -inset-2"
                viewBox="0 0 100 100"
                fill="none"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="47"
                  stroke="rgba(52,211,153,0.25)"
                  strokeWidth="1"
                  strokeDasharray="2 5"
                />
              </svg>
            </motion.div>

            <h3
              className="text-xl font-bold tracking-tight mb-2 font-display"
              style={{ color: "var(--bp-ink)" }}
            >
              Welcome back
            </h3>
            <p
              className="text-[13px] leading-relaxed mb-6 sm:mb-7"
              style={{ color: "var(--bp-ink-faint)" }}
            >
              Sign in to generate AI-powered UI components in seconds
            </p>

            {/* Stats — laid out like stamped permit fields */}
            <div className="flex justify-center gap-4 sm:gap-5 mb-6 sm:mb-7">
              {[
                ["YOUR", "API KEY"],
                ["∞", "Components"],
                ["JSX", "Ready"],
              ].map(([v, l], i) => (
                <div key={i} className="text-center px-1">
                  <div
                    className="text-base font-bold font-display"
                    style={{ color: "var(--bp-accent-bright)" }}
                  >
                    {v}
                  </div>
                  <div
                    className="text-[9px] uppercase tracking-wider font-medium font-mono"
                    style={{ color: "var(--bp-ink-faint)" }}
                  >
                    {l}
                  </div>
                  {i < 2 && <div className="hidden" />}
                </div>
              ))}
            </div>

            {/* Google button */}
            <motion.button
              onClick={handleGoogleLogin}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-[6px] font-semibold text-sm cursor-pointer border-none transition-shadow"
              style={{
                background: "var(--bp-ink)",
                color: "#0a2233",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 12px 36px rgba(16,185,129,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
              }}
            >
              <FcGoogle size={19} /> Continue with Google
            </motion.button>

            <p
              className="text-[11px] mt-4 sm:mt-5 font-mono"
              style={{ color: "var(--bp-ink-faint)" }}
            >
              No account needed for npm.{" "}
              <span
                className="border-b cursor-pointer transition-colors"
                style={{
                  color: "var(--bp-blue)",
                  borderColor: "rgba(110,163,194,0.3)",
                }}
              >
                View docs →
              </span>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Auth;
