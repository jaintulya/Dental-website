export function Plan({
  beds = 1,
  label = "Living",
  variant = 0,
}: {
  beds?: number;
  label?: string;
  variant?: number;
}) {
  const split = variant % 2 ? 190 : 215;
  return (
    <svg
      viewBox="0 0 400 246"
      role="img"
      aria-label={label + " schematic plan with " + beds + " bedroom zones"}
      style={{
        display: "block",
        background: "#faf6ed",
        color: "#303743",
        width: "100%",
      }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="4">
        <path d="M10 10H390V236H10V10M10 154H80M114 154H190M100 154V236" />
        <path d={"M" + split + " 10v226"} />
        {Array.from({ length: beds }, (_, n) => (
          <path
            key={n}
            d={"M" + split + " " + (10 + (226 / beds) * n) + "H390"}
          />
        ))}
      </g>
      <g fill="currentColor" fontSize="13" textAnchor="middle">
        <text x="100" y="118">
          {label}
        </text>
        <text x="50" y="202">
          Entry
        </text>
        <text x="146" y="202">
          Bath
        </text>
        {Array.from({ length: beds }, (_, n) => (
          <text key={n} x="300" y={15 + (226 / beds) * (n + 0.5)}>
            Bedroom {n + 1}
          </text>
        ))}
      </g>
      <path d="M40 28h120v32H40zM80 76h40v16H80z" fill="#be9569" />
    </svg>
  );
}
