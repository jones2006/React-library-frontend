const Frame = ({ children, className = "", tone = "accent" }) => {
  const borderColor = tone === "blue" ? "var(--bp-blue)" : "var(--bp-accent)";

  return (
    <div className={`relative ${className}`}>
      <span
        className="pointer-events-none absolute -top-px -left-px w-3 h-3 opacity-50"
        style={{
          borderTop: `1px solid ${borderColor}`,
          borderLeft: `1px solid ${borderColor}`,
        }}
      />
      <span
        className="pointer-events-none absolute -top-px -right-px w-3 h-3 opacity-50"
        style={{
          borderTop: `1px solid ${borderColor}`,
          borderRight: `1px solid ${borderColor}`,
        }}
      />
      <span
        className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 opacity-50"
        style={{
          borderBottom: `1px solid ${borderColor}`,
          borderLeft: `1px solid ${borderColor}`,
        }}
      />
      <span
        className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 opacity-50"
        style={{
          borderBottom: `1px solid ${borderColor}`,
          borderRight: `1px solid ${borderColor}`,
        }}
      />
      {children}
    </div>
  );
};

export default Frame;
