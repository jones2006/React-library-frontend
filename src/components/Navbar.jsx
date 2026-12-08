import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import {
  TbComponents,
  TbLogout,
  TbMenu2,
  TbX,
  TbSettings,
} from "react-icons/tb";
import { BrandIcon } from "../components/BrandIcon";

const Navbar = ({ userData, setShowAuth, handleLogout }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 lg:px-10 py-4 border-b border-[var(--bp-line)] bg-[var(--bp-bg)]/90 backdrop-blur-md">
      {/* Brand */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-3 cursor-pointer"
      >
        <div className="relative w-8 h-8 rotate-45 rounded-[3px] bg-gradient-to-br from-[var(--bp-accent)] to-[var(--bp-accent-bright)] flex items-center justify-center shadow-[0_0_16px_rgba(16,185,129,0.35)]">
          <BrandIcon size={20} color="var(--bp-bg)" />
        </div>

        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-tight font-display text-[var(--bp-ink)]">
            React Component UI Library
          </span>

          <span className="text-[9px] font-mono tracking-[2px] text-[var(--bp-ink-faint)] uppercase mt-2">
            Component Drafting Kit
          </span>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-[var(--bp-ink-dim)] font-mono">
        <a
          onClick={() => navigate("/component")}
          className="hover:text-[var(--bp-ink)] transition-colors duration-200 cursor-pointer"
        >
          Explore Components
        </a>

        {userData ? (
          <div className="relative" ref={profileRef}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setProfileOpen((v) => !v)}
              className="flex items-center gap-2.5 bg-[var(--bp-panel)] border border-[var(--bp-line)] hover:border-[var(--bp-blue)]/40 px-3 py-1.5 rounded-md transition-all cursor-pointer"
            >
              <div className="w-7 h-7 rounded-[4px] bg-gradient-to-br from-[var(--bp-accent)] to-[var(--bp-accent-bright)] flex items-center justify-center text-[var(--bp-bg)] text-[11px] font-bold font-mono">
                {getInitials(userData.name)}
              </div>

              <span className="text-[var(--bp-ink)] text-sm max-w-[100px] truncate">
                {userData.name}
              </span>
            </motion.button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-12 w-52 bg-[var(--bp-panel)] border border-[var(--bp-line)] rounded-lg shadow-[0_16px_40px_rgba(0,0,0,0.5)] overflow-hidden z-50"
                >
                  <div className="px-4 py-3.5 border-b border-[var(--bp-line)]">
                    <p className="text-[var(--bp-ink)] font-semibold text-sm truncate font-display">
                      {userData.name}
                    </p>

                    <p className="text-[var(--bp-ink-faint)] text-xs truncate mt-0.5 font-mono">
                      {userData.email || ""}
                    </p>
                  </div>

                  <div className="py-1.5">
                    {/* AI Settings */}
                    <button
                      onClick={() => {
                        navigate("/ai-settings");
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] hover:bg-white/[0.04] transition-colors cursor-pointer bg-transparent border-none text-left"
                    >
                      <TbSettings
                        size={16}
                        className="text-[var(--bp-accent)]"
                      />
                      AI Settings
                    </button>

                    {/* My Components */}
                    <button
                      onClick={() => {
                        navigate("/my-components");
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] hover:bg-white/[0.04] transition-colors cursor-pointer bg-transparent border-none text-left"
                    >
                      <TbComponents
                        size={16}
                        className="text-[var(--bp-blue)]"
                      />
                      My Components
                    </button>
                  </div>

                  <div className="border-t border-[var(--bp-line)] py-1.5">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400/80 hover:text-red-400 hover:bg-red-500/[0.06] transition-colors cursor-pointer bg-transparent border-none text-left"
                    >
                      <TbLogout size={16} />
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAuth(true)}
            className="flex items-center gap-2 bg-[var(--bp-accent)] text-[var(--bp-bg)] px-4 py-2 rounded-md text-sm font-semibold cursor-pointer border-none shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-shadow"
          >
            <HiSparkles size={14} />
            Sign In
          </motion.button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen((v) => !v)}
        className="md:hidden text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] transition-colors bg-transparent border-none cursor-pointer"
      >
        {menuOpen ? <TbX size={22} /> : <TbMenu2 size={22} />}
      </button>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 md:hidden bg-[var(--bp-panel)] border-b border-[var(--bp-line)] px-6 py-4 flex flex-col gap-3 font-mono text-sm"
          >
            <button
              onClick={() => {
                navigate("/component");
                setMenuOpen(false);
              }}
              className="text-left text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] py-2 bg-transparent border-none cursor-pointer"
            >
              Explore Components
            </button>

            {userData ? (
              <>
                <button
                  onClick={() => {
                    navigate("/ai-settings");
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-left text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] py-2 bg-transparent border-none cursor-pointer"
                >
                  <TbSettings size={16} />
                  AI Settings
                </button>

                <button
                  onClick={() => {
                    navigate("/my-components");
                    setMenuOpen(false);
                  }}
                  className="text-left text-[var(--bp-ink-dim)] hover:text-[var(--bp-ink)] py-2 bg-transparent border-none cursor-pointer"
                >
                  My Components
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="text-left text-red-400 py-2 bg-transparent border-none cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setShowAuth(true);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-[var(--bp-accent)] text-[var(--bp-bg)] py-2.5 rounded-md font-semibold border-none cursor-pointer"
              >
                <HiSparkles size={14} />
                Sign In
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
