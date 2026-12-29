/** Filled icon per service (`id` in content/services.json). Used in the Services menu and on the Services page. */
const D: Record<string, string> = {
  // screen with a pen
  design: "M3 4.5A2.5 2.5 0 0 1 5.5 2h13A2.5 2.5 0 0 1 21 4.5v3.2l-2.1-1.2L11 14.4V19H5.5A2.5 2.5 0 0 1 3 16.500zM19.300 9.100l2.600 2.600-7.300 7.300-3.200.6.6-3.200zM6 5.500v2h7v-2zm0 4v2h4v-2z",
  // browser window with code
  development: "M4.500 3h15A2.500 2.500 0 0 1 22 5.500V8H2V5.500A2.500 2.500 0 0 1 4.500 3zM2 9.500h20v9a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 2 18.500zm7.300 2.700L6 15.300l3.300 3.100 1.300-1.400-1.800-1.700 1.800-1.700zm5.400 0-1.300 1.400 1.800 1.700-1.800 1.700 1.300 1.400 3.300-3.100z",
  // clapper board with play
  motion: "M3 8.500h18v10A2.500 2.500 0 0 1 18.500 21h-13A2.500 2.500 0 0 1 3 18.500zm7 2.700v6l5-3zM5.300 3h2.900L6.400 7H3V5.300A2.300 2.300 0 0 1 5.300 3zm5 0h3.200l-1.800 4H8.500zm5.300 0h3.100A2.300 2.300 0 0 1 21 5.300V7h-7.200z",
  // spark with two small ones
  ai: "M10 3l2.100 5.900L18 11l-5.900 2.100L10 19l-2.100-5.900L2 11l5.900-2.100zM18.500 14.500l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1zM18.500 2l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z",
};

export default function ServiceIcon({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden className={className}>
      <path d={D[id] ?? D.ai} />
    </svg>
  );
}
