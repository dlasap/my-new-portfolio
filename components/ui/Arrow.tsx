/** Right arrow for internal links; `out` points up-right for links that leave the site. */
export function Arrow({ out = false }: { out?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`arrow shrink-0 ${out ? "arrow-out" : ""}`}
    >
      <path d={out ? "M7 17 17 7M8 7h9v9" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}
