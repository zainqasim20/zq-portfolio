import { siWhatsapp } from "simple-icons";

// The official logo is phone + thin outline bubble. Leaving out the bubble's inner edge gives the filled version.
const [phone, , bubble] = siWhatsapp.path.split(/m(?=-5\.421|8\.413)/);
const FILLED = `${phone}zM20.464 3.488${bubble.replace(/^8\.413-18\.297/, "")}`;

/** Floating button on every page: opens a WhatsApp chat with Zain, first line already typed. */
export default function WhatsAppButton({ href }: { href: string }) {
  const url = `${href}${href.includes("?") ? "&" : "?"}text=${encodeURIComponent("Hi Zain, I saw your portfolio and would like to talk about a project.")}`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat with Zain on WhatsApp">
      <svg viewBox="0 0 24 24" width="38" height="38" fill="currentColor" aria-hidden>
        <path d={FILLED} fillRule="evenodd" />
      </svg>
    </a>
  );
}
