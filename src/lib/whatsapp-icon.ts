import { siWhatsapp } from "simple-icons";

// The official logo is phone + thin outline bubble. Leaving out the bubble's inner edge gives the filled version (use with fillRule="evenodd").
const [phone, , bubble] = siWhatsapp.path.split(/m(?=-5\.421|8\.413)/);
export const WHATSAPP_FILLED = `${phone}zM20.464 3.488${bubble.replace(/^8\.413-18\.297/, "")}`;
