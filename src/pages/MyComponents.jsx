import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  TbCode,
  TbEye,
  TbBox,
  TbCopy,
  TbCheck,
  TbPackage,
  TbBrandNpm,
  TbChevronRight,
  TbSearch,
  TbLayoutSidebarLeftExpand,
  TbX,
  TbMenu2,
} from "react-icons/tb";
import { HiSparkles } from "react-icons/hi2";
import { SiValorant } from "react-icons/si";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import LiveComponentPreview from "../components/LiveComponentPreview";
import "../pages/styles/theme.css";
import Frame from "../components/Frame";
import { ServerUrl } from "../App";

// ── Copy button ──
function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);

  const handle = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handle}
      className="flex items-center gap-1.5 text-[11px] transition-colors bg-transparent border-none cursor-pointer px-2 py-1 rounded-[4px] font-mono"
      style={{ color: "var(--bp-ink-faint)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--bp-ink-dim)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--bp-ink-faint)";
      }}
    >
      {copied ? (
        <TbCheck size={13} style={{ color: "var(--bp-accent)" }} />
      ) : (
        <TbCopy size={13} />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

// ── Code block ──
function CodeBlock({ code, lang = "jsx" }) {
  return (
    <Frame tone="amber">
      <div
        className="rounded-[4px] overflow-hidden"
        style={{ background: "#081b28", border: "1px solid var(--bp-line)" }}
      >
        <div
          className="flex items-center justify-between px-4 py-2 border-b"
          style={{ borderColor: "var(--bp-line)" }}
        >
          <span
            className="text-[10px] font-mono uppercase tracking-widest"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            {lang}
          </span>
          <CopyBtn text={code} />
        </div>

        <pre
          className="px-4 py-3.5 text-[12px] font-mono leading-relaxed overflow-x-auto whitespace-pre"
          style={{ color: "var(--bp-accent-bright)" }}
        >
          {code}
        </pre>
      </div>
    </Frame>
  );
}

// ── Empty / Guide state ──
function GuidePanel() {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 sm:px-8 text-center py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 sm:mb-6">
          <motion.div
            animate={{ rotate: [45, 50, 45, 40, 45] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-[6px]"
            style={{
              background: "var(--bp-blue-dim)",
              border: "1px dashed rgba(110,163,194,0.35)",
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <TbPackage size={24} style={{ color: "var(--bp-blue)" }} />
          </div>
        </div>

        <h2
          className="text-base sm:text-lg font-bold mb-2 font-display"
          style={{ color: "var(--bp-ink-dim)" }}
        >
          Select a component
        </h2>

        <p
          className="text-xs sm:text-sm mb-8 sm:mb-10 max-w-sm mx-auto leading-relaxed"
          style={{ color: "var(--bp-ink-faint)" }}
        >
          Click any component from the sidebar to see its preview, code, and
          usage guide.
        </p>

        <p
          className="text-xs font-mono"
          style={{ color: "var(--bp-ink-faint)" }}
        >
          ← Select a component from the sidebar to get started
        </p>
      </motion.div>
    </div>
  );
}

// ── Detail panel ──
function DetailPanel({ component, onBack }) {
  const [activeTab, setActiveTab] = useState("preview");

  const usageCode = `import ${component.name} from "./${component.name}";

export default function App() {
  return (
    <div>
      <${component.name}${
        component.props?.length
          ? `\n        ${component.props.map((p) => `${p}={/* value */}`).join("\n        ")}`
          : ""
      } />
    </div>
  );
}`;

  return (
    <motion.div
      key={component._id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col h-full"
    >
      {/* Header */}
      <div
        className="flex items-start sm:items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b gap-3 flex-wrap"
        style={{ borderColor: "var(--bp-line)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {onBack && (
            <button
              onClick={onBack}
              className="sm:hidden flex items-center justify-center w-8 h-8 rounded-[4px] transition-colors cursor-pointer shrink-0"
              style={{
                background: "rgba(242,234,217,0.05)",
                border: "1px solid var(--bp-line)",
                color: "var(--bp-ink-faint)",
              }}
            >
              <TbX size={14} />
            </button>
          )}

          <div className="min-w-0">
            <h2
              className="text-sm sm:text-base font-bold truncate font-display"
              style={{ color: "var(--bp-ink)" }}
            >
              {component.name}
            </h2>

            <p
              className="text-[11px] sm:text-xs mt-0.5 truncate font-mono"
              style={{ color: "var(--bp-ink-faint)" }}
            >
              {component.props?.length > 0
                ? `Props: ${component.props.join(", ")}`
                : "No props"}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 rounded-md p-1 shrink-0 overflow-x-auto font-mono"
          style={{ background: "rgba(0,0,0,0.25)" }}
        >
          {[
            { id: "preview", icon: TbEye, label: "Preview" },
            { id: "code", icon: TbCode, label: "Code" },
            { id: "guide", icon: TbBox, label: "Guide" },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-[4px] text-[11px] sm:text-xs font-medium transition-all capitalize cursor-pointer border-none whitespace-nowrap"
              style={{
                background:
                  activeTab === id ? "var(--bp-accent)" : "transparent",
                color: activeTab === id ? "#0a2233" : "var(--bp-ink-faint)",
              }}
            >
              <Icon size={11} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {activeTab === "preview" && (
            <motion.div
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LiveComponentPreview code={component.code} />
            </motion.div>
          )}

          {activeTab === "code" && (
            <motion.div
              key="code"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CodeBlock code={component.code} lang="jsx" />
            </motion.div>
          )}

          {activeTab === "guide" && (
            <motion.div
              key="guide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <p
                className="text-[10px] font-bold tracking-[3px] uppercase font-mono flex items-center gap-2"
                style={{ color: "var(--bp-blue)" }}
              >
                <span
                  className="w-4 h-px"
                  style={{ background: "var(--bp-blue)", opacity: 0.5 }}
                />
                Usage Guide
              </p>

              {/* Step 1 */}
              <div>
                <p
                  className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                  style={{ color: "var(--bp-ink-dim)" }}
                >
                  <TbCopy size={13} />
                  <span
                    className="font-bold"
                    style={{ color: "var(--bp-accent)" }}
                  >
                    01
                  </span>{" "}
                  Copy the component code
                </p>

                <CodeBlock code={component.code} lang="jsx" />
              </div>

              {/* Step 2 */}
              <div>
                <p
                  className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                  style={{ color: "var(--bp-ink-dim)" }}
                >
                  <TbCode size={13} />
                  <span
                    className="font-bold"
                    style={{ color: "var(--bp-accent)" }}
                  >
                    02
                  </span>{" "}
                  Create a new file
                </p>

                <CodeBlock code={`${component.name}.jsx`} lang="filename" />

                <p
                  className="text-[11px] mt-2 px-1"
                  style={{ color: "var(--bp-ink-faint)" }}
                >
                  Paste the copied code into this file.
                </p>
              </div>

              {/* Step 3 */}
              <div>
                <p
                  className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                  style={{ color: "var(--bp-ink-dim)" }}
                >
                  <HiSparkles size={13} />
                  <span
                    className="font-bold"
                    style={{ color: "var(--bp-accent)" }}
                  >
                    03
                  </span>{" "}
                  Import and use in App.jsx
                </p>

                <CodeBlock code={usageCode} lang="jsx" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Sidebar content ──
function SidebarContent({ components, selected, onSelect, search, setSearch }) {
  return (
    <>
      {/* Search */}
      <div
        className="px-3 py-3 border-b"
        style={{ borderColor: "var(--bp-line)" }}
      >
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-[4px]"
          style={{
            background: "rgba(242,234,217,0.03)",
            border: "1px solid var(--bp-line)",
          }}
        >
          <TbSearch
            size={13}
            className="shrink-0"
            style={{ color: "var(--bp-ink-faint)" }}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="bg-transparent text-xs outline-none w-full font-mono"
            style={{ color: "var(--bp-ink-dim)" }}
          />
        </div>
      </div>

      {/* Label */}
      <div className="px-4 pt-3 pb-1.5">
        <p
          className="text-[9px] font-bold tracking-[2.5px] uppercase font-mono"
          style={{ color: "var(--bp-ink-faint)" }}
        >
          My Components · {components.length}
        </p>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto py-1 px-2">
        {components.length === 0 ? (
          <p
            className="text-xs text-center py-8 px-3 font-mono"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            No components yet
          </p>
        ) : (
          components.map((c, i) => {
            const isActive = selected?._id === c._id;

            return (
              <button
                key={c._id}
                onClick={() => onSelect(c)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[4px] text-sm transition-all cursor-pointer border text-left mb-0.5"
                style={{
                  background: isActive ? "var(--bp-accent-dim)" : "transparent",
                  borderColor: isActive
                    ? "rgba(224,138,60,0.28)"
                    : "transparent",
                  color: isActive
                    ? "var(--bp-accent-bright)"
                    : "var(--bp-ink-dim)",
                }}
              >
                <span
                  className="text-[9px] font-mono shrink-0 w-5 text-right"
                  style={{
                    color: isActive
                      ? "var(--bp-accent)"
                      : "var(--bp-ink-faint)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="truncate font-medium text-xs flex-1">
                  {c.name}
                </span>

                {isActive && (
                  <TbChevronRight size={13} className="shrink-0 ml-1" />
                )}
              </button>
            );
          })
        )}
      </div>
    </>
  );
}

// ── MAIN PAGE ──
export default function MyComponentsPage() {
  const { userData } = useSelector((s) => s.user);
  const navigate = useNavigate();

  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch logged-in user's private components
  useEffect(() => {
    let cancelled = false;

    const fetchMyComponents = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await axios.get(
          `${ServerUrl}/api/component/my-components`,
          {
            withCredentials: true,
          },
        );

        if (!cancelled) {
          setComponents(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Fetch my components error:", err);

        if (!cancelled) {
          setError(
            err.response?.data?.message || "Failed to load your components",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (userData?._id) {
      fetchMyComponents();
    } else {
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [userData?._id]);

  // Filter components
  const myComponents = (components || [])
    .filter((c) => c.visibility === "private")
    .filter((c) => {
      const ownerId = typeof c.owner === "object" ? c.owner?._id : c.owner;

      return ownerId === userData?._id;
    })
    .filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name?.localeCompare(b.name));

  // Automatically clear selected component if removed from list
  useEffect(() => {
    if (
      selected &&
      !myComponents.some((component) => component._id === selected._id)
    ) {
      setSelected(null);
    }
  }, [selected, myComponents]);

  const handleSelect = (c) => {
    setSelected(c);
    setDrawerOpen(false);
  };

  // Close drawer on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <div
      className="min-h-screen flex flex-col overflow-hidden relative"
      style={{
        background: "var(--bp-bg)",
        color: "var(--bp-ink)",
        fontFamily: "'IBM Plex Sans', sans-serif",
      }}
    >
      {/* Graph-paper backdrop */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.4] z-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* NAVBAR */}
      <nav
        className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-8 py-3.5 sm:py-4 border-b backdrop-blur-md shrink-0"
        style={{
          borderColor: "var(--bp-line)",
          background: "rgba(10,34,51,0.9)",
        }}
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 sm:gap-2.5 bg-transparent border-none cursor-pointer"
        >
          <div
            className="w-7 h-7 sm:w-8 sm:h-8 rotate-45 rounded-[3px] flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
              boxShadow: "0 0 14px rgba(224,138,60,0.35)",
            }}
          >
            <SiValorant size={12} color="#0a2233" className="-rotate-45" />
          </div>

          <span
            className="text-sm sm:text-base font-bold font-display"
            style={{ color: "var(--bp-ink)" }}
          >
            React Virtual AI
          </span>
        </button>

        <div className="flex items-center gap-2">
          {/* Desktop label */}
          <div
            className="hidden sm:flex items-center gap-2 text-xs font-mono"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            <TbLayoutSidebarLeftExpand size={14} />
            <span>My Components</span>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="sm:hidden flex items-center justify-center w-8 h-8 rounded-[4px] transition-colors cursor-pointer"
            style={{
              background: "rgba(242,234,217,0.04)",
              border: "1px solid var(--bp-line)",
              color: "var(--bp-ink-faint)",
            }}
          >
            <TbMenu2 size={16} />
          </button>
        </div>
      </nav>

      {/* BODY */}
      <div
        className="relative z-10 flex flex-1 overflow-hidden"
        style={{ height: "calc(100vh - 57px)" }}
      >
        {/* DESKTOP SIDEBAR */}
        <aside
          className="hidden sm:flex w-52 md:w-56 shrink-0 flex-col border-r overflow-hidden"
          style={{
            borderColor: "var(--bp-line)",
            background: "var(--bp-bg2)",
          }}
        >
          <SidebarContent
            components={myComponents}
            selected={selected}
            onSelect={handleSelect}
            search={search}
            setSearch={setSearch}
          />
        </aside>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setDrawerOpen(false)}
                className="sm:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />

              <motion.div
                key="drawer"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 32,
                }}
                className="sm:hidden fixed top-0 left-0 z-50 h-full w-72 flex flex-col"
                style={{
                  background: "var(--bp-bg2)",
                  borderRight: "1px solid var(--bp-line)",
                }}
              >
                {/* Drawer header */}
                <div
                  className="flex items-center justify-between px-4 py-4 border-b"
                  style={{ borderColor: "var(--bp-line)" }}
                >
                  <span
                    className="text-xs font-bold tracking-widest uppercase font-mono"
                    style={{ color: "var(--bp-ink-faint)" }}
                  >
                    My Components
                  </span>

                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center transition-colors cursor-pointer bg-transparent border-none"
                    style={{ color: "var(--bp-ink-faint)" }}
                  >
                    <TbX size={14} />
                  </button>
                </div>

                <SidebarContent
                  components={myComponents}
                  selected={selected}
                  onSelect={handleSelect}
                  search={search}
                  setSearch={setSearch}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* MAIN CONTENT */}
        <main
          className="flex-1 overflow-hidden min-w-0"
          style={{ background: "var(--bp-bg)" }}
        >
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <p
                className="text-sm font-mono"
                style={{ color: "var(--bp-ink-faint)" }}
              >
                Loading components...
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <p className="text-sm font-mono" style={{ color: "#ef7777" }}>
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 rounded-[4px] text-xs font-mono cursor-pointer"
                style={{
                  background: "var(--bp-accent)",
                  color: "#0a2233",
                }}
              >
                Try Again
              </button>
            </div>
          ) : selected ? (
            <DetailPanel
              component={selected}
              onBack={() => setSelected(null)}
            />
          ) : (
            <GuidePanel />
          )}
        </main>
      </div>
    </div>
  );
}
