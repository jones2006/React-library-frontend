import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import {
  TbArrowRight,
  TbCopy,
  TbCheck,
  TbLogout,
  TbComponents,
} from "react-icons/tb";
import { SiValorant } from "react-icons/si";
import Auth from "../components/Auth";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setAllComponents, setAllUsers, setUserData } from "../redux/userSlice";
import axios from "axios";
import { ServerUrl } from "../App";
import "../pages/styles/theme.css";
import { features, steps } from "../data/homeData";
import Frame from "../components/Frame";
import Navbar from "../components/Navbar";

const Eyebrow = ({ children }) => (
  <p className="text-[10px] font-semibold tracking-[3px] uppercase text-[var(--bp-blue)] mb-3 font-mono flex items-center justify-center gap-2">
    <span className="w-4 h-px bg-[var(--bp-blue)]/50" />
    {children}
    <span className="w-4 h-px bg-[var(--bp-blue)]/50" />
  </p>
);

export default function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [checkingAI, setCheckingAI] = useState(false);

  const profileRef = useRef(null);

  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Admin redirect
  useEffect(() => {
    if (userData?.role === "admin") {
      navigate("/admin");
    }
  }, [userData, navigate]);

  // Close profile popup when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("npm install @jones2006/reactlibrary");

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Check login and AI provider configuration
  const handleGenerateClick = async () => {
    if (checkingAI) return;

    if (!userData) {
      setShowAuth(true);
      return;
    }

    try {
      setCheckingAI(true);

      const { data } = await axios.get(`${ServerUrl}/api/ai-keys`, {
        withCredentials: true,
      });

      const providers = data.providers || {};

      // At least one provider must have an API key and selected model
      const hasConfiguredProvider = Object.values(providers).some(
        (provider) =>
          provider?.configured === true && Boolean(provider?.selectedModel),
      );

      if (hasConfiguredProvider) {
        navigate("/generate");
      } else {
        navigate("/ai-settings");
      }
    } catch (error) {
      console.error("AI configuration check failed:", error);

      if (error.response?.status === 401) {
        dispatch(setUserData(null));
        setShowAuth(true);
      } else {
        alert(
          error.response?.data?.message ||
            "Unable to check AI settings. Please try again.",
        );
      }
    } finally {
      setCheckingAI(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get(ServerUrl + "/api/auth/logout", {
        withCredentials: true,
      });

      dispatch(setUserData(null));
      dispatch(setAllComponents(null));
      dispatch(setAllUsers(null));

      navigate("/");
    } catch (e) {
      console.log(e);
    }

    setProfileOpen(false);
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const draw = (delay = 0) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      delay,
      duration: 1.1,
      ease: "easeInOut",
    },
  });

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className="min-h-screen bg-[var(--bp-bg)] text-[var(--bp-ink)] overflow-x-hidden"
      style={{
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}
    >
      {/* Graph-paper backdrop */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div
        className="fixed inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
          backgroundSize: "210px 210px",
        }}
      />

      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[min(760px,100vw)] h-72 bg-[radial-gradient(ellipse,rgba(16,185,129,0.07)_0%,transparent_70%)] pointer-events-none" />

      {/* Navbar */}
      <Navbar
        userData={userData}
        setShowAuth={setShowAuth}
        handleLogout={handleLogout}
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden sticky top-[65px] z-30 bg-[var(--bp-bg)]/97 backdrop-blur-md border-b border-[var(--bp-line)] px-4 py-4 flex flex-col gap-3 font-mono"
          >
            <a
              onClick={() => navigate("/component")}
              className="text-sm text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] transition-colors py-1 cursor-pointer"
            >
              Components
            </a>

            {userData ? (
              <>
                <div className="flex items-center gap-2.5 py-2 border-t border-[var(--bp-line)]">
                  <div className="w-7 h-7 rounded-[4px] bg-gradient-to-br from-[var(--bp-accent)] to-[var(--bp-accent-bright)] flex items-center justify-center text-[#0a2233] text-[11px] font-bold">
                    {getInitials(userData.name)}
                  </div>

                  <span className="text-[var(--bp-ink)] text-sm">
                    {userData.name}
                  </span>
                </div>

                <button
                  onClick={() => {
                    navigate("/my-components");
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] transition-colors py-1 bg-transparent border-none cursor-pointer text-left"
                >
                  <TbComponents size={15} />
                  My Components
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm text-red-400/80 hover:text-red-400 transition-colors py-1 bg-transparent border-none cursor-pointer text-left"
                >
                  <TbLogout size={15} />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setShowAuth(true);
                  setMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 bg-[var(--bp-accent)] text-[#0a2233] px-4 py-2.5 rounded-md text-sm font-semibold cursor-pointer border-none mt-1"
              >
                <HiSparkles size={14} />
                Sign In
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12 sm:pb-20 text-center">
        <motion.div
          {...fadeUp(0.05)}
          className="relative inline-flex items-center gap-2 text-[10px] font-semibold tracking-[2.5px] uppercase text-[var(--bp-blue)] border border-dashed border-[var(--bp-blue)]/35 bg-[var(--bp-panel)]/60 rounded-full px-4 py-1.5 mb-6 sm:mb-7 font-mono"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--bp-accent)] animate-pulse" />
          AI-Powered React COMPONENT UI Library
        </motion.div>

        <motion.h1
          {...fadeUp(0.12)}
          className="relative text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-5 sm:mb-6 font-display"
        >
          Build React UI
          <br />
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[var(--bp-accent)] to-[var(--bp-accent-bright)]">
            Faster with AI
            <svg
              className="absolute left-0 -bottom-2 w-full h-2"
              viewBox="0 0 220 8"
              fill="none"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M2 4 H218"
                stroke="var(--bp-accent)"
                strokeWidth="1.5"
                strokeDasharray="1 6"
                strokeLinecap="round"
                {...draw(0.7)}
              />
            </svg>
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="text-[var(--bp-ink-dim)] text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10 font-light px-2"
        >
          Use prebuilt VirtualUI components or generate custom ones with AI.
          Copy clean JSX directly into your project in seconds.
        </motion.p>

        <motion.div
          {...fadeUp(0.27)}
          className="flex justify-center mb-7 sm:mb-8 px-2"
        >
          <Frame tone="blue" className="w-full max-w-xs sm:max-w-fit">
            <div className="flex items-center gap-2 sm:gap-3 bg-[var(--bp-panel)]/80 border border-[var(--bp-line)] px-4 sm:px-5 py-3 text-xs sm:text-sm font-mono">
              <span className="text-[var(--bp-blue)]">$</span>

              <span className="text-[var(--bp-ink)] truncate">
                npm install @jones2006/reactlibrary
              </span>

              <button
                onClick={handleCopy}
                className="ml-1 text-[var(--bp-ink-faint)] hover:text-[var(--bp-accent)] transition-colors cursor-pointer bg-transparent border-none flex-shrink-0"
              >
                {copied ? (
                  <TbCheck size={15} className="text-[var(--bp-accent)]" />
                ) : (
                  <TbCopy size={15} />
                )}
              </button>
            </div>
          </Frame>
        </motion.div>

        <motion.div
          {...fadeUp(0.33)}
          className="flex flex-col sm:flex-row justify-center gap-3 px-4 sm:px-0"
        >
          <motion.button
            onClick={() => navigate("/component")}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 bg-[var(--bp-ink)] text-[#0a2233] rounded-md font-semibold text-sm cursor-pointer border-none shadow-[0_4px_24px_rgba(0,0,0,0.25)] hover:shadow-[0_6px_32px_rgba(0,0,0,0.35)] transition-shadow w-full sm:w-auto"
          >
            Get Started <TbArrowRight size={15} />
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleGenerateClick}
            disabled={checkingAI}
            className="flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 border border-[var(--bp-ink)]/20 rounded-md text-sm text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] hover:border-[var(--bp-ink)]/35 transition-all cursor-pointer bg-transparent w-full sm:w-auto disabled:opacity-60 disabled:cursor-wait"
          >
            {checkingAI ? (
              <span className="animate-spin">◌</span>
            ) : (
              <HiSparkles size={14} />
            )}
            {checkingAI ? "Checking..." : "Generate AI Component"}
          </motion.button>
        </motion.div>

        {/* Code preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-12 sm:mt-16 mx-auto max-w-2xl relative"
        >
          <Frame tone="amber">
            <div className="bg-[var(--bp-panel)]/85 border border-[var(--bp-line)] rounded-[4px] p-4 sm:p-5 text-left shadow-[0_30px_60px_rgba(0,0,0,0.4)] backdrop-blur-sm overflow-x-auto">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-[2px] border border-[var(--bp-blue)]/50" />
                <span className="w-2.5 h-2.5 rounded-[2px] border border-[var(--bp-blue)]/50" />
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--bp-accent)]/70" />

                <span className="ml-3 text-[11px] text-[var(--bp-ink-faint)] font-mono">
                  App.jsx
                </span>

                <span className="ml-auto text-[9px] text-[var(--bp-ink-faint)] font-mono tracking-widest hidden sm:inline">
                  FIG. A — CARD
                </span>
              </div>

              <div className="font-mono text-[11px] sm:text-[12.5px] leading-6 space-y-0.5 min-w-[280px]">
                <p>
                  <span className="text-[var(--bp-blue)]">import</span>{" "}
                  <span className="text-[var(--bp-ink)]/90">
                    {"{ Button, Card }"}
                  </span>{" "}
                  <span className="text-[var(--bp-blue)]">from</span>{" "}
                  <span className="text-[var(--bp-accent-bright)]">
                    '@jones2006/reactlibrary'
                  </span>
                  <span className="text-[var(--bp-ink-faint)]">;</span>
                </p>

                <p className="text-[var(--bp-ink-faint)]"> </p>

                <p>
                  <span className="text-[var(--bp-blue)]">
                    export default function
                  </span>{" "}
                  <span className="text-[var(--bp-accent-bright)]">App</span>
                  <span className="text-[var(--bp-ink-dim)]">() {"{"}</span>
                </p>

                <p>
                  <span className="text-[var(--bp-ink-faint)]">
                    {"  return ("}
                  </span>
                </p>

                <p>
                  <span className="text-[var(--bp-ink-faint)]">{"    <"}</span>
                  <span className="text-[var(--bp-blue)]">Card</span>{" "}
                  <span className="text-[var(--bp-accent-bright)]/80">
                    title
                  </span>
                  <span className="text-[var(--bp-ink-faint)]">{"="}</span>
                  <span className="text-[var(--bp-accent-bright)]">
                    {'"Dashboard"'}
                  </span>
                  <span className="text-[var(--bp-ink-faint)]">{">"}</span>
                </p>

                <p>
                  <span className="text-[var(--bp-ink-faint)]">
                    {"      <"}
                  </span>
                  <span className="text-[var(--bp-blue)]">Button</span>{" "}
                  <span className="text-[var(--bp-accent-bright)]/80">
                    Text
                  </span>
                  <span className="text-[var(--bp-ink-faint)]">{"="}</span>
                  <span className="text-[var(--bp-accent-bright)]">
                    {'"Hello"'}
                  </span>
                  <span className="text-[var(--bp-ink-faint)]">{" />"}</span>
                </p>

                <p>
                  <span className="text-[var(--bp-ink-faint)]">{"    </"}</span>
                  <span className="text-[var(--bp-blue)]">Card</span>
                  <span className="text-[var(--bp-ink-faint)]">{">"}</span>
                </p>

                <p>
                  <span className="text-[var(--bp-ink-faint)]">{"  );"}</span>
                </p>

                <p>
                  <span className="text-[var(--bp-ink-dim)]">{"}"}</span>
                </p>
              </div>
            </div>
          </Frame>

          <div className="hidden sm:flex flex-col justify-between absolute -left-6 top-2 bottom-2 opacity-40">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="w-3 h-px bg-[var(--bp-blue)]" />
            ))}
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10 sm:mb-14"
        >
          <Eyebrow>What's inside</Eyebrow>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display">
            Everything you need
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <Frame tone="blue" className="h-full">
                <div className="group h-full p-5 sm:p-6 border border-[var(--bp-line)] bg-[var(--bp-panel)]/40 hover:bg-[var(--bp-accent-dim)] hover:border-[var(--bp-accent)]/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-[4px] bg-[var(--bp-blue)]/10 border border-[var(--bp-blue)]/25 flex items-center justify-center mb-4 group-hover:border-[var(--bp-accent)]/40 transition-colors">
                    <Icon
                      size={18}
                      className="text-[var(--bp-blue)] group-hover:text-[var(--bp-accent-bright)] transition-colors"
                    />
                  </div>

                  <h3 className="font-semibold text-[var(--bp-ink)] mb-2 text-[15px] font-display">
                    {title}
                  </h3>

                  <p className="text-sm text-[var(--bp-ink-dim)] leading-relaxed">
                    {text}
                  </p>
                </div>
              </Frame>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12 sm:mb-16"
        >
          <Eyebrow>Simple process</Eyebrow>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display">
            How it works
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-[var(--bp-line)]" />

          <motion.div
            className="hidden lg:block absolute top-7 left-0 h-px bg-gradient-to-r from-[var(--bp-blue)] to-[var(--bp-accent)] origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            style={{ right: 0, width: "100%" }}
          />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {steps.map(({ n, title, text }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative text-center group"
              >
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-5">
                  <div className="absolute inset-0 rotate-45 rounded-[4px] bg-[var(--bp-bg2)] border border-[var(--bp-blue)]/25 group-hover:border-[var(--bp-accent)]/50 group-hover:shadow-[0_0_18px_rgba(16,185,129,0.12)] transition-all duration-300" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] text-[var(--bp-blue)] group-hover:text-[var(--bp-accent)] font-bold tracking-widest font-mono transition-colors">
                      {n}
                    </span>
                  </div>
                </div>

                <h3 className="font-semibold text-[var(--bp-ink)] mb-2 text-[13px] sm:text-[14px] font-display">
                  {title}
                </h3>

                <p className="text-[11px] sm:text-xs text-[var(--bp-ink-dim)] leading-relaxed">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Frame tone="amber">
            <div className="relative border border-[var(--bp-line)] bg-gradient-to-br from-[var(--bp-bg2)] to-[var(--bp-bg)] p-8 sm:p-14 text-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.09)_0%,transparent_60%)] pointer-events-none" />

              <div className="relative z-10">
                <Eyebrow>Start building</Eyebrow>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 sm:mb-4 font-display">
                  Ready to generate
                  <br />
                  your new component?
                </h2>

                {userData ? (
                  <>
                    <p className="text-[var(--bp-ink-dim)] mb-7 sm:mb-8 text-sm max-w-md mx-auto leading-relaxed">
                      Welcome back,{" "}
                      <span className="text-[var(--bp-accent-bright)]">
                        {userData.name}
                      </span>
                      ! Continue building amazing components.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                      <motion.button
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleGenerateClick}
                        disabled={checkingAI}
                        className="flex items-center justify-center gap-2 bg-[var(--bp-accent)] text-[#0a2233] px-7 py-3.5 rounded-md font-semibold text-sm cursor-pointer border-none shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.45)] transition-shadow disabled:opacity-60"
                      >
                        <HiSparkles size={15} />
                        {checkingAI ? "Checking..." : "Generate Component"}
                      </motion.button>

                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate("/my-components")}
                        className="flex items-center justify-center gap-2 px-7 py-3.5 border border-[var(--bp-ink)]/20 rounded-md text-sm text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] hover:border-[var(--bp-ink)]/35 transition-all cursor-pointer bg-transparent"
                      >
                        <TbComponents size={15} />
                        My Components
                      </motion.button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-[var(--bp-ink-dim)] mb-7 sm:mb-8 text-sm max-w-md mx-auto leading-relaxed">
                      Sign in with Google and connect your own AI provider API
                      key to start generating production-ready UI components.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-3">
                      <motion.button
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowAuth(true)}
                        className="flex items-center justify-center gap-2 bg-[var(--bp-accent)] text-[#0a2233] px-7 py-3.5 rounded-md font-semibold text-sm cursor-pointer border-none shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.45)] transition-shadow"
                      >
                        <HiSparkles size={15} />
                        Get Started Free
                      </motion.button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Frame>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--bp-line)] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rotate-45 rounded-[3px] bg-gradient-to-br from-[var(--bp-accent)] to-[var(--bp-accent-bright)] flex items-center justify-center">
              <SiValorant size={10} color="#0a2233" className="-rotate-45" />
            </div>

            <span className="text-sm font-semibold text-[var(--bp-ink-dim)] font-display">
              React Component UI Library
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 text-xs text-[var(--bp-ink-faint)] font-mono">
            <a
              onClick={() => navigate("/component")}
              className="hover:text-[var(--bp-ink-dim)] transition-colors cursor-pointer"
            >
              Components
            </a>

            <a className="hover:text-[var(--bp-ink-dim)] transition-colors">
              jonesjtechie@gmail.com
            </a>
          </div>

          <p className="text-xs text-[var(--bp-ink-faint)] font-mono order-last sm:order-none">
            © {new Date().getFullYear()} REACT-COMPONENT-UI-LIBRARY. All rights
            reserved.
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {showAuth && <Auth onClose={() => setShowAuth(false)} />}
      </AnimatePresence>
    </div>
  );
}
