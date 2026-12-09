import { useState, useEffect } from "react";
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
  TbPlus,
  TbMenu2,
} from "react-icons/tb";
import { HiSparkles } from "react-icons/hi2";
import { SiValorant } from "react-icons/si";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import LiveComponentPreview from "../components/LiveComponentPreview";
import "../pages/styles/theme.css";
import Frame from "../components/Frame";
import * as LibraryComponents from "@jones2006/reactlibrary";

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
      className="flex items-center gap-1.5 text-[11px] transition-colors bg-transparent border-none cursor-pointer px-2 py-1 rounded-[4px] font-mono shrink-0"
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

// ── Code block — drafted as a schematic sheet ──
function CodeBlock({ code, lang = "jsx" }) {
  return (
    <Frame tone="amber" className="w-full">
      <div
        className="rounded-[4px] overflow-hidden"
        style={{ background: "#081b28", border: "1px solid var(--bp-line)" }}
      >
        <div
          className="flex items-center justify-between gap-3 px-4 py-2 border-b"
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
  const { userData } = useSelector((state) => state.user);
  return (
    <div className="h-full overflow-y-auto">
      <div className="min-h-full flex items-center justify-center px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl mx-auto text-center"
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

          {userData ? (
            <>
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
                Click any component from the sidebar to see its preview, code,
                and usage guide.
              </p>
            </>
          ) : (
            <>
              <h2
                className="text-base sm:text-lg font-bold mb-2 font-display"
                style={{ color: "var(--bp-ink-dim)" }}
              >
                Sign in to explore components
              </h2>
              <p
                className="text-xs sm:text-sm mb-8 sm:mb-10 max-w-sm mx-auto leading-relaxed"
                style={{ color: "var(--bp-ink-faint)" }}
              >
                Sign in first to browse prebuilt components, live previews, and
                usage guides.
              </p>
            </>
          )}

          <div className="w-full max-w-md mx-auto text-left space-y-4 mb-8">
            <p
              className="text-[10px] font-bold tracking-[3px] uppercase mb-4 font-mono flex items-center gap-2"
              style={{ color: "var(--bp-blue)" }}
            >
              <span
                className="w-4 h-px shrink-0"
                style={{ background: "var(--bp-blue)", opacity: 0.5 }}
              />
              Quick Start Guide
            </p>

            <div className="space-y-4">
              <div>
                <p
                  className="text-xs mb-2 flex items-center gap-1.5 font-mono"
                  style={{ color: "var(--bp-ink-dim)" }}
                >
                  <span
                    className="font-bold"
                    style={{ color: "var(--bp-accent)" }}
                  >
                    01
                  </span>{" "}
                  Install the package
                </p>
                <CodeBlock
                  code={`npm install @jones2006/reactlibrary`}
                  lang="bash"
                />
              </div>

              <div>
                <p
                  className="text-xs mb-2 flex items-center gap-1.5 font-mono"
                  style={{ color: "var(--bp-ink-dim)" }}
                >
                  <span
                    className="font-bold"
                    style={{ color: "var(--bp-accent)" }}
                  >
                    02
                  </span>{" "}
                  Import your component
                </p>
                <CodeBlock
                  code={`import { ComponentName } from "@jones2006/reactlibrary";`}
                  lang="jsx"
                />
              </div>

              <div>
                <p
                  className="text-xs mb-2 flex items-center gap-1.5 font-mono"
                  style={{ color: "var(--bp-ink-dim)" }}
                >
                  <span
                    className="font-bold"
                    style={{ color: "var(--bp-accent)" }}
                  >
                    03
                  </span>{" "}
                  Use in your App.jsx
                </p>
                <CodeBlock
                  code={`import { UserAvatar, PricingCard } from "@jones2006/reactlibrary";\n\nexport default function App() {\n  return (\n    <div>\n      <UserAvatar src="/user.png" />\n      <PricingCard title="Pro" price={99} />\n    </div>\n  );\n}`}
                  lang="jsx"
                />
              </div>
            </div>
          </div>

          <p
            className="text-xs font-mono"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            ← Select a component from the sidebar to get started
          </p>
        </motion.div>
      </div>
    </div>
  );
}

// ── Detail panel ──
function DetailPanel({ component, onBack }) {
  const [activeTab, setActiveTab] = useState("preview");

  const importCode = `import { ${component.name} } from "@jones2006/reactlibrary";`;
  const usageCode = `import { ${component.name} } from "@jones2006/reactlibrary";\n\nexport default function App() {\n  return (\n    <div>\n      <${component.name}${
    component.props?.length
      ? `\n        ${component.props.map((p) => `${p}={/* value */}`).join("\n        ")}`
      : ""
  } />\n    </div>\n  );\n}`;

  return (
    <motion.div
      key={component._id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="grid h-full"
      style={{ gridTemplateRows: "auto 1fr" }}
    >
      {/* Header */}
      <div
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b"
        style={{ borderColor: "var(--bp-line)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Back button on mobile */}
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
          className="flex gap-1 rounded-md p-1 overflow-x-auto font-mono self-start md:self-auto shrink-0"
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
              className="flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-[4px] text-[11px] sm:text-xs font-medium transition-all capitalize cursor-pointer border-none whitespace-nowrap flex-1 md:flex-none"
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
      <div className="overflow-y-auto">
        <div className="px-4 sm:px-6 py-5 sm:py-6 max-w-4xl mx-auto w-full">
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
                className="space-y-6"
              >
                {component.props?.length > 0 && (
                  <div>
                    <p
                      className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                      style={{ color: "var(--bp-ink-dim)" }}
                    >
                      <TbBox size={13} /> Props
                    </p>
                    {/* Prop table, drafted as a materials schedule */}
                    <Frame tone="blue">
                      <div
                        className="rounded-[4px] overflow-x-auto"
                        style={{ border: "1px solid var(--bp-line)" }}
                      >
                        <table className="w-full text-xs min-w-[320px]">
                          <thead>
                            <tr
                              style={{
                                background: "var(--bp-panel)",
                                borderBottom: "1px solid var(--bp-line)",
                              }}
                            >
                              <th
                                className="text-left px-4 py-2.5 font-medium font-mono uppercase tracking-wider text-[10px]"
                                style={{ color: "var(--bp-blue)" }}
                              >
                                Name
                              </th>
                              <th
                                className="text-left px-4 py-2.5 font-medium font-mono uppercase tracking-wider text-[10px]"
                                style={{ color: "var(--bp-blue)" }}
                              >
                                Type
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {component.props.map((p, i) => (
                              <tr
                                key={i}
                                style={{
                                  borderBottom: "1px solid var(--bp-line)",
                                  background:
                                    i % 2 === 0
                                      ? "transparent"
                                      : "rgba(242,234,217,0.015)",
                                }}
                              >
                                <td
                                  className="px-4 py-2.5 font-mono"
                                  style={{ color: "var(--bp-accent-bright)" }}
                                >
                                  {p}
                                </td>
                                <td
                                  className="px-4 py-2.5 font-mono"
                                  style={{ color: "var(--bp-ink-faint)" }}
                                >
                                  any
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Frame>
                  </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p
                      className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                      style={{ color: "var(--bp-ink-dim)" }}
                    >
                      <TbBrandNpm size={13} /> Install
                    </p>
                    <CodeBlock
                      code={`npm install @jones2006/reactlibrary`}
                      lang="bash"
                    />
                  </div>

                  <div>
                    <p
                      className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                      style={{ color: "var(--bp-ink-dim)" }}
                    >
                      <TbCode size={13} /> Import
                    </p>
                    <CodeBlock code={importCode} lang="jsx" />
                  </div>
                </div>

                <div>
                  <p
                    className="text-xs font-semibold mb-3 flex items-center gap-2 font-mono"
                    style={{ color: "var(--bp-ink-dim)" }}
                  >
                    <HiSparkles size={13} /> Usage in App.jsx
                  </p>
                  <CodeBlock code={usageCode} lang="jsx" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// ── Sidebar content (shared between desktop & mobile drawer) ──

function SidebarContent({
  publicComponents,
  selected,
  onSelect,
  search,
  setSearch,
  navigate,
}) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <div
        className="px-3 py-3 border-b shrink-0"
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
            placeholder="Search components..."
            className="bg-transparent text-xs outline-none w-full font-mono"
            style={{ color: "var(--bp-ink-dim)" }}
          />
        </div>
      </div>

      <div className="px-4 pt-3 pb-1.5 shrink-0">
        <p
          className="text-[9px] font-bold tracking-[2.5px] uppercase font-mono"
          style={{ color: "var(--bp-ink-faint)" }}
        >
          NPM Library · {publicComponents.length}
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto py-1 px-2">
        {publicComponents.length === 0 ? (
          <p
            className="text-xs text-center py-8 px-3 font-mono"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            No components found
          </p>
        ) : (
          publicComponents.map((c, i) => {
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
      <div
        className="shrink-0 p-3 border-t"
        style={{ borderColor: "var(--bp-line)" }}
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/")}
          className="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-[4px] border border-dashed transition-all cursor-pointer"
          style={{
            borderColor: "rgba(74, 222, 128, 0.4)",
            color: "#4ade80",
            background: "rgba(74, 222, 128, 0.06)",
          }}
        >
          <TbPlus size={17} />
          <span className="text-xs font-semibold font-mono">
            Generate Components
          </span>
        </motion.button>
      </div>
    </div>
  );
}

const libraryComponents = [
  "Button",
  "Card",
  "ImageCard",
  "Navbar",
  "ProfileCard",
  "Carousel",
  "Loader",
  "AnimatedButton",
  "Footer",
  "AnimatedForm",
  "DarkModeToggle",
  "Calendar",
  "ColorPicker",
  "RatingCard",
  "BreadCrumb",
  "Spinner",
  "Timeline",
  "MarqueeIcons",
  "Pagination",
  "FileUpload",
  "Slider",
  "Collapsible",
].map((name) => ({
  _id: `library-${name}`,
  name,
  props: [],
  code: `render(<${name} />)`,
  visibility: "public",
  source: "library",
}));

// ── MAIN PAGE ──
export default function ComponentsPage() {
  const { allcomponents } = useSelector((s) => s.user);
  const navigate = useNavigate();

  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) setDrawerOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const publicComponents = libraryComponents.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (c) => {
    setSelected(c);
    setDrawerOpen(false); // close drawer on mobile after selecting
  };

  return (
    <div
      className="h-screen grid overflow-hidden relative"
      style={{
        background: "var(--bp-bg)",
        color: "var(--bp-ink)",
        fontFamily: "'IBM Plex Sans', sans-serif",
        gridTemplateRows: "auto 1fr",
      }}
    >
      {/* graph-paper backdrop, consistent with the rest of the app */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.4] z-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── NAVBAR ── */}
      <nav
        className="relative z-40 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 border-b backdrop-blur-md"
        style={{
          borderColor: "var(--bp-line)",
          background: "rgba(10,34,51,0.9)",
        }}
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 sm:gap-2.5 bg-transparent border-none cursor-pointer min-w-0"
        >
          <div
            className="w-7 h-7 sm:w-8 sm:h-8 rotate-45 rounded-[3px] flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--bp-accent) 0%, var(--bp-accent-bright) 100%)",
              boxShadow: "0 0 14px rgba(224,138,60,0.35)",
            }}
          >
            <SiValorant size={12} color="#0a2233" className="-rotate-45" />
          </div>
          <span
            className="text-sm sm:text-base font-bold font-display truncate"
            style={{ color: "var(--bp-ink)" }}
          >
            React Virtual UI
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop label */}
          <div
            className="hidden sm:flex items-center gap-2 text-xs font-mono"
            style={{ color: "var(--bp-ink-faint)" }}
          >
            <TbLayoutSidebarLeftExpand size={14} />
            <span>Component Explorer</span>
          </div>

          {/* Mobile hamburger — opens sidebar drawer */}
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

      {/* ── BODY ── */}
      <div
        className="relative z-10 grid overflow-hidden min-h-0"
        style={{ gridTemplateColumns: "auto 1fr" }}
      >
        {/* ── DESKTOP SIDEBAR (hidden on mobile) ── */}
        <aside
          className="hidden sm:block w-56 md:w-60 lg:w-64 min-h-0 border-r overflow-hidden"
          style={{ borderColor: "var(--bp-line)", background: "var(--bp-bg2)" }}
        >
          <SidebarContent
            publicComponents={publicComponents}
            selected={selected}
            onSelect={handleSelect}
            search={search}
            setSearch={setSearch}
            navigate={navigate}
          />
        </aside>

        {/* ── MOBILE DRAWER OVERLAY ── */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setDrawerOpen(false)}
                className="sm:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              />

              {/* Drawer panel */}
              <motion.div
                key="drawer"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                className="sm:hidden fixed top-0 left-0 z-50 h-full w-72 max-w-[85vw] grid"
                style={{
                  background: "var(--bp-bg2)",
                  borderRight: "1px solid var(--bp-line)",
                  gridTemplateRows: "auto 1fr",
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
                    Components
                  </span>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    className="w-7 h-7 rounded-[4px] flex items-center justify-center transition-colors cursor-pointer bg-transparent border-none"
                    style={{ color: "var(--bp-ink-faint)" }}
                  >
                    <TbX size={14} />
                  </button>
                </div>

                <div className="min-h-0">
                  <SidebarContent
                    publicComponents={publicComponents}
                    selected={selected}
                    onSelect={handleSelect}
                    search={search}
                    setSearch={setSearch}
                    navigate={navigate}
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ── MAIN CONTENT ── */}
        <main
          className="min-w-0 min-h-0 overflow-hidden"
          style={{ background: "var(--bp-bg)" }}
        >
          {selected ? (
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
