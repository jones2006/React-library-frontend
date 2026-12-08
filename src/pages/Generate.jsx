import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "motion/react";
import {
  FiZap,
  FiSave,
  FiEye,
  FiCode,
  FiUploadCloud,
  FiArrowRight,
  FiLoader,
  FiPackage,
  FiAlertCircle,
  FiCheckCircle,
  FiCpu,
  FiLayers,
  FiArrowLeft,
  FiRefreshCw,
} from "react-icons/fi";
import { ServerUrl } from "../App";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import LiveComponentPreview from "../components/LiveComponentPreview";
import "../pages/styles/theme.css";
import Frame from "../components/Frame";

// Toast
const Toast = ({ message, type, onClose }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 40 }}
    className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-md shadow-2xl font-mono"
    style={{
      background:
        type === "success"
          ? "var(--bp-good)"
          : type === "error"
            ? "var(--bp-bad)"
            : "var(--bp-panel)",
      border: "1px solid rgba(242,234,217,0.15)",
      color: "var(--bp-ink)",
      minWidth: "220px",
    }}
  >
    {type === "success" ? (
      <FiCheckCircle size={18} />
    ) : (
      <FiAlertCircle size={18} />
    )}

    <span className="text-sm font-medium">{message}</span>

    <button
      onClick={onClose}
      className="ml-auto text-[var(--bp-ink)]/60 hover:text-[var(--bp-ink)] text-xs bg-transparent border-none cursor-pointer"
    >
      ✕
    </button>
  </motion.div>
);

// Main Page
export default function ComponentGenerator() {
  const [prompt, setPrompt] = useState("");
  const [activeTab, setActiveTab] = useState("preview");
  const [generated, setGenerated] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [toast, setToast] = useState(null);
  const [savedComponentId, setSavedComponentId] = useState(null);
  const [isPublished, setIsPublished] = useState(false);

  const { userData } = useSelector((state) => state.user);
  const userRole = userData?.role;

  const navigate = useNavigate();

  const showToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Generate Component
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      showToast("Please enter a component description", "error");
      return;
    }

    setGenerating(true);
    setGenerated(null);
    setSavedComponentId(null);
    setIsPublished(false);

    try {
      const { data } = await axios.post(
        ServerUrl + "/api/component/generate",
        { prompt },
        { withCredentials: true },
      );

      setGenerated(data.parsed);
      setActiveTab("preview");
    } catch (err) {
      showToast(err.response?.data?.message || "Generation failed", "error");
    } finally {
      setGenerating(false);
    }
  };

  // Generate New
  const handleGenerateNew = () => {
    setPrompt("");
    setGenerated(null);
    setSavedComponentId(null);
    setIsPublished(false);
    setActiveTab("preview");
  };

  const handleBack = () => navigate("/");

  // Save Component
  const handleSave = async () => {
    if (!generated) return;

    setSaving(true);

    try {
      const res = await axios.post(
        ServerUrl + "/api/component/save",
        {
          name: generated.name,
          code: generated.code,
          props: generated.props,
        },
        { withCredentials: true },
      );

      setSavedComponentId(res.data._id);
      showToast("Component saved successfully!", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  // Publish to npm
  const handlePublish = async () => {
    if (!savedComponentId) return;

    setPublishing(true);

    try {
      await axios.post(
        `${ServerUrl}/api/component/publish`,
        { componentId: savedComponentId },
        { withCredentials: true },
      );

      setIsPublished(true);
      showToast("Published to npm successfully!", "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Publish failed", "error");
    } finally {
      setPublishing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleGenerate();
    }
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: "var(--bp-bg)",
        color: "var(--bp-ink)",
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}
    >
      {/* Graph-paper backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.3]"
        style={{
          backgroundImage:
            "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-[-10%] left-[-5%] w-96 h-96 rounded-full pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--bp-accent) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div
        className="absolute bottom-[-10%] right-[-5%] w-80 h-80 rounded-full pointer-events-none opacity-15"
        style={{
          background:
            "radial-gradient(circle, var(--bp-blue) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {/* Back to Home */}
        <div className="mb-6 flex justify-start">
          <motion.button
            type="button"
            onClick={handleBack}
            whileTap={{ scale: 0.97 }}
            whileHover={{ x: -2 }}
            className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-all cursor-pointer"
            style={{
              background: "rgba(242,234,217,0.04)",
              border: "1px solid var(--bp-line)",
              color: "var(--bp-ink-dim)",
            }}
          >
            <FiArrowLeft size={15} />
            Back to Home
          </motion.button>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 font-mono"
            style={{
              background: "var(--bp-blue-dim)",
              border: "1px solid rgba(110,163,194,0.35)",
            }}
          >
            <FiCpu size={14} style={{ color: "var(--bp-blue)" }} />

            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--bp-blue)" }}
            >
              AI Component Studio
            </span>
          </div>

          <h1
            className="text-5xl font-bold mb-3 leading-tight font-display"
            style={{ letterSpacing: "-0.03em" }}
          >
            <span style={{ color: "var(--bp-ink)" }}>Build with </span>

            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AI
            </span>
          </h1>

          <p
            className="text-base max-w-md mx-auto"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            Describe your React component in plain English. Preview, save, and
            publish — all in one place.
          </p>
        </motion.div>

        {/* Prompt Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Frame tone="amber">
            <div
              className="rounded-[4px] p-1"
              style={{
                background: "var(--bp-panel)",
                border: "1px solid var(--bp-line)",
              }}
            >
              <div className="flex items-start gap-3 p-4">
                <FiZap
                  className="mt-1 shrink-0"
                  size={20}
                  style={{ color: "var(--bp-blue)" }}
                />

                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="A glassmorphism pricing card with a toggle for monthly/annual billing..."
                  rows={3}
                  className="w-full bg-transparent text-[15px] resize-none outline-none leading-relaxed"
                  style={{ color: "var(--bp-ink)" }}
                />
              </div>

              <div className="flex items-center justify-between px-4 pb-3">
                <span
                  className="text-xs font-mono"
                  style={{ color: "var(--bp-ink-faint)" }}
                >
                  Ctrl + Enter to generate
                </span>

                <motion.button
                  onClick={handleGenerate}
                  disabled={generating || !prompt.trim()}
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ y: -1 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all border-none cursor-pointer"
                  style={{
                    background: generating
                      ? "var(--bp-accent-dim)"
                      : "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
                    boxShadow: generating
                      ? "none"
                      : "0 0 24px rgba(16,185,129,0.35)",
                    color: "#0a2233",
                  }}
                >
                  {generating ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 1,
                        ease: "linear",
                      }}
                      className="inline-block"
                    >
                      <FiLoader size={15} />
                    </motion.span>
                  ) : (
                    <FiZap size={15} />
                  )}

                  {generating ? "Generating..." : "Generate"}
                </motion.button>
              </div>
            </div>
          </Frame>
        </motion.div>

        {/* Output Panel */}
        <AnimatePresence>
          {generated && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
            >
              <Frame tone="blue">
                <div
                  className="rounded-[4px] overflow-hidden"
                  style={{
                    background: "var(--bp-panel)",
                    border: "1px solid var(--bp-line)",
                  }}
                >
                  {/* Panel Header */}
                  <div
                    className="flex items-center justify-between px-5 py-4 border-b"
                    style={{ borderColor: "var(--bp-line)" }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-[4px] flex items-center justify-center"
                        style={{ background: "var(--bp-blue-dim)" }}
                      >
                        <FiLayers
                          size={14}
                          style={{ color: "var(--bp-blue)" }}
                        />
                      </div>

                      <div>
                        <p
                          className="text-sm font-semibold font-display"
                          style={{ color: "var(--bp-ink)" }}
                        >
                          {generated.name}
                        </p>

                        <p
                          className="text-xs font-mono"
                          style={{ color: "var(--bp-ink-faint)" }}
                        >
                          {generated.props?.length > 0
                            ? `Props: ${generated.props.join(", ")}`
                            : "No props"}
                        </p>
                      </div>
                    </div>

                    {/* Tabs */}
                    <div
                      className="flex gap-1 rounded-md p-1 font-mono"
                      style={{ background: "rgba(0,0,0,0.25)" }}
                    >
                      {["preview", "code"].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-medium transition-all capitalize border-none cursor-pointer"
                          style={{
                            background:
                              activeTab === tab
                                ? "var(--bp-accent)"
                                : "transparent",
                            color:
                              activeTab === tab
                                ? "#0a2233"
                                : "var(--bp-ink-faint)",
                          }}
                        >
                          {tab === "preview" ? (
                            <FiEye size={12} />
                          ) : (
                            <FiCode size={12} />
                          )}
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="p-5">
                    <AnimatePresence mode="wait">
                      {activeTab === "preview" ? (
                        <motion.div
                          key="preview"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          {generated?.code && (
                            <LiveComponentPreview code={generated.code} />
                          )}
                        </motion.div>
                      ) : (
                        <motion.div
                          key="code"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="rounded-[4px] overflow-auto"
                          style={{
                            background: "#081b28",
                            border: "1px solid var(--bp-line)",
                            maxHeight: "340px",
                          }}
                        >
                          <pre
                            className="p-5 text-xs leading-relaxed font-mono whitespace-pre-wrap"
                            style={{ color: "var(--bp-accent-bright)" }}
                          >
                            {generated.code}
                          </pre>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Action Bar */}
                  <div className="flex items-center gap-3 px-5 pb-5 pt-1 flex-wrap font-mono">
                    {/* ADMIN FLOW */}
                    {userRole === "admin" && (
                      <>
                        <motion.button
                          onClick={handleSave}
                          disabled={saving || !!savedComponentId}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          style={{
                            background: savedComponentId
                              ? "var(--bp-good-dim)"
                              : "rgba(242,234,217,0.05)",
                            border: savedComponentId
                              ? "1px solid rgba(79,174,142,0.3)"
                              : "1px solid var(--bp-line)",
                            color: savedComponentId
                              ? "var(--bp-good)"
                              : "var(--bp-ink)",
                          }}
                        >
                          {saving ? (
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{
                                repeat: Infinity,
                                duration: 1,
                                ease: "linear",
                              }}
                            >
                              <FiLoader size={14} />
                            </motion.span>
                          ) : savedComponentId ? (
                            <FiCheckCircle size={14} />
                          ) : (
                            <FiSave size={14} />
                          )}

                          {saving
                            ? "Saving..."
                            : savedComponentId
                              ? "Saved"
                              : "Save Component"}
                        </motion.button>

                        {savedComponentId && !isPublished && (
                          <motion.button
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            onClick={handlePublish}
                            disabled={publishing}
                            whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-all disabled:opacity-40 border-none cursor-pointer"
                            style={{
                              background: publishing
                                ? "var(--bp-blue-dim)"
                                : "linear-gradient(135deg, var(--bp-blue) 0%, #4d7c99 100%)",
                              boxShadow: publishing
                                ? "none"
                                : "0 0 20px rgba(110,163,194,0.3)",
                              color: "#0a2233",
                            }}
                          >
                            {publishing ? (
                              <motion.span
                                animate={{ rotate: 360 }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 1,
                                  ease: "linear",
                                }}
                              >
                                <FiLoader size={14} />
                              </motion.span>
                            ) : (
                              <FiUploadCloud size={14} />
                            )}

                            {publishing ? "Publishing..." : "Publish to npm"}
                          </motion.button>
                        )}

                        {isPublished && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold"
                            style={{
                              background: "var(--bp-good-dim)",
                              border: "1px solid rgba(79,174,142,0.3)",
                              color: "var(--bp-good)",
                            }}
                          >
                            <FiCheckCircle size={14} />
                            Published
                          </motion.div>
                        )}

                        {savedComponentId && (
                          <motion.div
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 ml-auto"
                          >
                            <motion.button
                              onClick={handleBack}
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all border-none cursor-pointer"
                              style={{
                                background: "rgba(242,234,217,0.04)",
                                border: "1px solid var(--bp-line)",
                                color: "var(--bp-ink-dim)",
                              }}
                            >
                              <FiArrowLeft size={14} />
                              Back
                            </motion.button>

                            <motion.button
                              onClick={handleGenerateNew}
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-all border-none cursor-pointer"
                              style={{
                                background:
                                  "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
                                boxShadow: "0 0 20px rgba(224,138,60,0.3)",
                                color: "#0a2233",
                              }}
                            >
                              <FiRefreshCw size={14} />
                              Generate New
                            </motion.button>
                          </motion.div>
                        )}
                      </>
                    )}

                    {/* USER FLOW */}
                    {userRole === "user" && (
                      <>
                        <motion.button
                          onClick={handleSave}
                          disabled={saving || !!savedComponentId}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          style={{
                            background: savedComponentId
                              ? "var(--bp-good-dim)"
                              : "rgba(242,234,217,0.05)",
                            border: savedComponentId
                              ? "1px solid rgba(79,174,142,0.3)"
                              : "1px solid var(--bp-line)",
                            color: savedComponentId
                              ? "var(--bp-good)"
                              : "var(--bp-ink)",
                          }}
                        >
                          {saving ? (
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{
                                repeat: Infinity,
                                duration: 1,
                                ease: "linear",
                              }}
                            >
                              <FiLoader size={14} />
                            </motion.span>
                          ) : savedComponentId ? (
                            <FiCheckCircle size={14} />
                          ) : (
                            <FiSave size={14} />
                          )}

                          {saving
                            ? "Saving..."
                            : savedComponentId
                              ? "Saved"
                              : "Save Component"}
                        </motion.button>

                        {savedComponentId && (
                          <motion.div
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 ml-auto flex-wrap"
                          >
                            <motion.button
                              onClick={handleBack}
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all border-none cursor-pointer"
                              style={{
                                background: "rgba(242,234,217,0.04)",
                                border: "1px solid var(--bp-line)",
                                color: "var(--bp-ink-dim)",
                              }}
                            >
                              <FiArrowLeft size={14} />
                              Back
                            </motion.button>

                            <motion.button
                              onClick={handleGenerateNew}
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold transition-all border-none cursor-pointer"
                              style={{
                                background:
                                  "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
                                boxShadow: "0 0 20px rgba(224,138,60,0.3)",
                                color: "#0a2233",
                              }}
                            >
                              <FiRefreshCw size={14} />
                              Generate New
                            </motion.button>

                            <motion.a
                              href="/my-components"
                              whileTap={{ scale: 0.97 }}
                              className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all"
                              style={{
                                background: "var(--bp-blue-dim)",
                                border: "1px solid rgba(110,163,194,0.3)",
                                color: "var(--bp-blue)",
                              }}
                            >
                              <FiPackage size={14} />
                              My Components
                              <FiArrowRight size={13} />
                            </motion.a>
                          </motion.div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </Frame>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!generated && !generating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center py-16"
          >
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div
                className="absolute inset-0 rotate-45 rounded-[4px]"
                style={{
                  background: "var(--bp-blue-dim)",
                  border: "1px solid rgba(110,163,194,0.3)",
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <FiCpu size={26} style={{ color: "var(--bp-blue)" }} />
              </div>
            </div>

            <p
              className="text-sm font-mono"
              style={{ color: "var(--bp-ink-faint)" }}
            >
              Describe your component above and hit Generate
            </p>
          </motion.div>
        )}

        {/* Generating State */}
        {generating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "linear",
              }}
              className="w-12 h-12 rounded-full border-2 border-transparent mx-auto mb-4"
              style={{
                borderTopColor: "var(--bp-accent)",
                borderRightColor: "var(--bp-blue)",
              }}
            />

            <p
              className="text-sm font-mono"
              style={{ color: "var(--bp-ink-faint)" }}
            >
              AI is crafting your component...
            </p>
          </motion.div>
        )}
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
