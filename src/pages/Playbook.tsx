import React, { useState } from "react";
import { Check } from "lucide-react";
import { submitToBrevo } from "../utils/submitToBrevo";

const PDF_URL = "/downloads/ai-delegation-playbook.pdf";

export default function Playbook() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // Open the workbook right away, inside the click, so browsers don't block the new tab.
    window.open(PDF_URL, "_blank", "noopener");
    setIsDone(true);

    // Every signup goes to Brevo. SOURCE records whether they ticked the weekly-email box,
    // so only opted-in contacts get the weekly newsletter (CASL express consent).
    const listId =
      Number(import.meta.env.VITE_BREVO_LIST_PLAYBOOK) ||
      Number(import.meta.env.VITE_BREVO_LIST_FREEBIE) ||
      5;
    submitToBrevo(email, listId, {
      FIRSTNAME: name,
      SOURCE: consent ? "ai_delegation_playbook_optin" : "ai_delegation_playbook",
    }).catch((err) => console.error("Brevo signup failed", err));
  };

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-xl mx-auto bg-white border border-[#E8D5B5] p-8 md:p-12 shadow-sm rounded-[2px]">
        <p className="text-[12px] font-semibold tracking-[0.14em] text-gold uppercase mb-4">
          Free workbook · Pan Seth
        </p>
        <h1 className="font-serif text-[30px] md:text-[36px] font-bold tracking-tight text-ink leading-tight">
          The AI Delegation Playbook
        </h1>
        <p className="font-sans text-[17px] text-ink-muted leading-relaxed mt-3">
          3 workflows I'd delegate to AI first to get my week back: meetings, weekly reports and your inbox.
        </p>

        {!isDone ? (
          <form onSubmit={handleSubmit} className="space-y-5 mt-8 text-left">
            <div className="space-y-2">
              <label htmlFor="pb-name" className="block text-[13px] font-medium tracking-wide text-teal">
                First name
              </label>
              <input
                id="pb-name"
                type="text"
                required
                autoComplete="given-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-ink/15 focus:border-teal bg-white text-ink text-[15px] rounded-[1px] transition-colors focus-visible:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="pb-email" className="block text-[13px] font-medium tracking-wide text-teal">
                Email
              </label>
              <input
                id="pb-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-ink/15 focus:border-teal bg-white text-ink text-[15px] rounded-[1px] transition-colors focus-visible:outline-none"
              />
            </div>

            <label className="flex items-start gap-3 text-[13px] text-ink-muted leading-snug cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-[3px] h-4 w-4 accent-[#1A3C34]"
              />
              <span>
                Yes, send me Pan's weekly email with AI tips for busy leaders. You can unsubscribe anytime.
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-4 bg-gold hover:bg-gold-hover text-ink font-sans font-semibold text-[15px] cursor-pointer transition-all"
            >
              Open my workbook
            </button>
            <p className="text-center text-[11px] text-ink-faint">
              The Forward Org, Toronto. Your details stay with Pan and are never sold.
            </p>
          </form>
        ) : (
          <div className="mt-8 text-center space-y-4">
            <div className="w-12 h-12 text-teal border border-teal/20 mx-auto flex items-center justify-center rounded-[1px]">
              <Check size={24} strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-[24px] font-bold text-ink">Your workbook is open in a new tab</h2>
            <p className="font-sans text-[15px] text-ink-muted">
              Didn't see it? Open it here. Start with the workflow that annoys you most.
            </p>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              download="AI_Delegation_Playbook.pdf"
              className="inline-flex justify-center items-center py-4 px-8 bg-gold hover:bg-gold-hover text-ink font-sans font-semibold text-[15px]"
            >
              Open the AI Delegation Playbook (PDF)
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
