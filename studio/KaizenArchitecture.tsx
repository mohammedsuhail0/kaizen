import { whatsappLink } from "./contact";
import glass from "./Island.module.css";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";

export function KaizenScopeModal({
  open,
  plan,
  onClose,
}: {
  plan?: string;
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [focus, setFocus] = useState(plan ?? "Custom operational platform");
  const [notes, setNotes] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    el.showModal();
    return () => el.close();
  }, [open]);

  if (!open) return null;

  const brief = [
    "Hi Kaizen Labs! I’d like to discuss a project.",
    name.trim() && "Name: " + name.trim(),
    email.trim() && "Email: " + email.trim(),
    "Focus: " + focus,
    plan && plan !== focus && "Plan: " + plan,
    notes.trim() && "Details: " + notes.trim(),
  ].filter(Boolean).join("\n");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = "mailto:mdsuhailtab.1@gmail.com?subject=Kaizen%20Labs%20project%20brief&body=" + encodeURIComponent(brief);
  };

  const handleResetAndClose = () => {
    setFocus(plan ?? "Custom operational platform");

    setName("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <dialog ref={dialog} className={`${glass.island} ${glass.scope}`}
      aria-label="Start a build" onCancel={event => { event.preventDefault(); handleResetAndClose(); }}
      onClick={e => { if (e.target === e.currentTarget) handleResetAndClose(); }}>
      <div>
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/60 text-[#0142B7] hover:bg-[#EFEEEB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7]"
        >
          <X className="h-4 w-4" />
        </button>



            <img
              src="/brand/kaizen-logo-primary.webp"
              alt="KAIZEN LABS"
              className="h-7 w-auto object-contain"
            />
            <h3
              id="scope-modal-title"
              className="mt-5 text-[26px] font-semibold tracking-[-0.035em] text-[#131418]"
            >
              Start a build
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#394456]">
              Review and send your brief in your email app or WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <fieldset className="min-w-0 space-y-4">
              <div>
                <label htmlFor="brief-name" className="block text-[13px] font-medium text-[#131418]">Your name</label>
                <input id="brief-name"
                  type="text"
                  required
                  maxLength={100} autoComplete="name" value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="mt-1.5 w-full rounded-xl border border-[#E1E5EB] bg-white/65 px-3.5 py-2.5 text-base sm:text-[14px] text-[#131418] focus:border-[#0142B7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-email" className="block text-[13px] font-medium text-[#131418]">Work email</label>
                <input id="brief-email"
                  type="email"
                  required
                  maxLength={254} autoComplete="email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[#E1E5EB] bg-white/65 px-3.5 py-2.5 text-base sm:text-[14px] text-[#131418] focus:border-[#0142B7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="brief-focus" className="block text-[13px] font-medium text-[#131418]">Primary focus</label>
                <select id="brief-focus"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E1E5EB] bg-white/65 px-3.5 py-2.5 text-base sm:text-[14px] text-[#131418] focus:border-[#0142B7] focus:bg-white focus:outline-none"
                >
                  {plan && <option>{plan}</option>}
                  <option>Custom operational platform</option>
                  <option>Hardware & biometric integration</option>
                  <option>Billing & client portal</option>
                  <option>Design system & web product</option>
                </select>
              </div>

              <div>
                <label htmlFor="brief-notes" className="block text-[13px] font-medium text-[#131418]">
                  What should the system solve?
                </label>
                <textarea id="brief-notes"
                  rows={3}
                  maxLength={4000} value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly describe your current bottleneck..."
                  className="mt-1.5 w-full rounded-xl border border-[#E1E5EB] bg-white/65 px-3.5 py-2.5 text-base sm:text-[14px] text-[#131418] focus:border-[#0142B7] focus:bg-white focus:outline-none"
                />
              </div>

              </fieldset>
              <button

                type="submit"
                className="kaizen-pill-btn mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0142B7] px-5 py-3 text-[15px] font-medium text-white hover:bg-[#01328C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7]"
              >
                <span>Continue with email</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href={whatsappLink(brief)} target="_blank" rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#087a52]/30 bg-white/70 px-4 py-3 text-[15px] font-semibold text-[#066645] hover:bg-white">
                <MessageCircle size={19} aria-hidden="true"/> Continue on WhatsApp
              </a>
            </form>
      </div>
    </dialog>
  );
}
