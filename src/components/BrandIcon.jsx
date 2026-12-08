export const BrandIcon = ({
  size = 22,
  color = "currentColor",
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
  >
    <ellipse
      cx="12"
      cy="12"
      rx="9"
      ry="3.6"
      transform="rotate(-30 12 12)"
      stroke={color}
      strokeWidth="2"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9"
      ry="3.6"
      transform="rotate(30 12 12)"
      stroke={color}
      strokeWidth="2"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9"
      ry="3.6"
      transform="rotate(90 12 12)"
      stroke={color}
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="2.2" fill={color} />
  </svg>
);
