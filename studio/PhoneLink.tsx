import { Phone } from "lucide-react";
import { whatsapp } from "../lib/agency.js";

export function PhoneLink() {
  const digits = whatsapp.split("/").pop()!;
  const display = digits.replace(/^(91)(\d{5})(\d{5})$/, "+$1 $2 $3");
  return (
    <a href={`tel:+${digits}`} className="inline-flex items-center gap-2 whitespace-nowrap font-semibold hover:underline">
      <Phone size={15} aria-hidden="true" />{display}
    </a>
  );
}
