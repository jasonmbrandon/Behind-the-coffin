import { useEffect, useRef, useState } from "react";
import { BodyDiagram, placementOptions } from "./BodyDiagram";

const FORMSPREE_ID = import.meta.env.PUBLIC_FORMSPREE_ID as string | undefined;

const STEPS = ["Idea", "Style", "Placement", "Details", "Budget", "You"] as const;

const OPTIONS = {
  style: ["American Traditional", "Neo-Traditional", "Color", "Black & Gray", "Blackwork", "Fine Line", "Script", "Cover-up", "Custom / Original", "Not sure yet"],
  size: ["Small (palm or less)", "Medium (hand to forearm)", "Large (half sleeve or bigger)", "Full sleeve / back piece", "Not sure yet"],
  color: ["Color", "Black & gray", "Both", "Not sure yet"],
  first: ["Yes, my first", "No, I have tattoos"],
  coverup: ["No", "Yes, covering an old tattoo"],
  budget: ["Under $500", "$500 to $1,000", "$1,000 to $2,500", "$2,500 and up", "Not sure, I want Trent's guidance"],
  timeline: ["As soon as possible", "Within a month", "In 1 to 3 months", "Flexible, no rush"],
  contact: ["Text", "Call", "Email"],
};

type Data = {
  idea: string; files: File[]; style: string; placement: string[]; size: string; measurements: string;
  color: string; first: string; coverup: string; budget: string; timeline: string;
  name: string; phone: string; email: string; contact: string;
};

const initial: Data = {
  idea: "", files: [], style: "", placement: [], size: "", measurements: "",
  color: "", first: "", coverup: "", budget: "", timeline: "",
  name: "", phone: "", email: "", contact: "Text",
};

function Choice({ legend, name, options, value, onChange, cols = 2, error }: {
  legend: string; name: string; options: string[]; value: string; onChange: (v: string) => void; cols?: number; error?: string;
}) {
  return (
    <fieldset className="mt-8 first:mt-0">
      <legend className="font-ui mb-3 text-xs uppercase tracking-[0.2em] text-ash">{legend}</legend>
      <div className={`grid gap-2 ${cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o) => (
          <label key={o} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-base transition-colors ${value === o ? "border-gold bg-gold/10 text-foreground" : "border-brass/50 text-foreground/80 hover:border-gold/70"}`}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            <span aria-hidden="true" className={`h-3 w-3 shrink-0 rotate-45 border ${value === o ? "border-gold bg-gold" : "border-brass"}`} />
            {o}
          </label>
        ))}
      </div>
      {error && <p className="font-ui mt-2 text-xs text-[#e0846b]" role="alert">{error}</p>}
    </fieldset>
  );
}

const inputCls = "font-serif w-full border border-brass/60 bg-background/60 px-4 py-3 text-lg text-foreground placeholder:text-ash/50 focus:border-gold focus:outline-none";

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const topRef = useRef<HTMLDivElement>(null);
  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    topRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0 && d.idea.trim().length < 5) e.idea = "Tell me a little about the idea.";
    if (s === 1 && !d.style) e.style = "Pick a style, or 'Not sure yet'.";
    if (s === 2 && d.placement.length === 0) e.placement = "Tap where it's going, on the diagram or the list.";
    if (s === 2 && !d.size) e.size = "Pick an approximate size.";
    if (s === 3) { if (!d.color) e.color = "Choose one."; if (!d.first) e.first = "Choose one."; if (!d.coverup) e.coverup = "Choose one."; }
    if (s === 4) { if (!d.budget) e.budget = "Choose a range."; if (!d.timeline) e.timeline = "Choose a timeline."; }
    if (s === 5) {
      if (!d.name.trim()) e.name = "Your name, please.";
      if (d.phone.replace(/\D/g, "").length < 10) e.phone = "A phone number Trent can text.";
      if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "A valid email.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => validate(step) && setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => { setErrors({}); setStep((s) => Math.max(s - 1, 0)); };

  const togglePlacement = (label: string) =>
    set("placement", d.placement.includes(label) ? d.placement.filter((x) => x !== label) : [...d.placement, label]);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const imgs = [...list].filter((f) => f.type.startsWith("image/") && f.size < 10 * 1024 * 1024);
    set("files", [...d.files, ...imgs].slice(0, 5));
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate(5)) return;
    if (!FORMSPREE_ID) { setStatus("error"); return; }
    setStatus("sending");
    const fd = new FormData();
    fd.append("_subject", `New tattoo request: ${d.name} (${d.style})`);
    fd.append("_replyto", d.email);
    fd.append("Name", d.name);
    fd.append("Phone", d.phone);
    fd.append("Email", d.email);
    fd.append("Preferred contact", d.contact);
    fd.append("Idea", d.idea);
    fd.append("Style", d.style);
    fd.append("Placement", d.placement.join(", "));
    fd.append("Size", d.size);
    fd.append("Measurements", d.measurements || "-");
    fd.append("Color", d.color);
    fd.append("First tattoo", d.first);
    fd.append("Cover-up", d.coverup);
    fd.append("Budget", d.budget);
    fd.append("Timeline", d.timeline);
    d.files.forEach((f, i) => fd.append(`reference_${i + 1}`, f));
    const hp = (e.currentTarget as HTMLFormElement).elements.namedItem("_gotcha") as HTMLInputElement | null;
    if (hp?.value) fd.append("_gotcha", hp.value);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-gold/50 bg-wood/50 p-10 text-center" role="status">
        <p className="eyebrow">Received</p>
        <h2 className="h-display mt-4 text-4xl">It's in Trent's hands.</h2>
        <p className="mx-auto mt-5 max-w-md text-xl text-foreground/85">He replies within 24 hours by {d.contact.toLowerCase()} to talk through your idea. A deposit holds your date once you've talked.</p>
        <a href="/work" className="btn-ghost mt-8">Browse the work while you wait</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="border border-brass/40 bg-wood/40 p-6 md:p-10">
      <div ref={topRef} tabIndex={-1} className="scroll-mt-28 focus:outline-none">
        <div className="flex items-center justify-between">
          <p className="font-ui text-xs uppercase tracking-[0.25em] text-ash">Step {step + 1} of {STEPS.length}</p>
          <p className="font-ui text-xs uppercase tracking-[0.25em] text-gold">{STEPS[step]}</p>
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span key={s} className={`h-0.5 flex-1 transition-colors duration-500 ${i <= step ? "bg-gold" : "bg-brass/30"}`} />
          ))}
        </div>
      </div>

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div key={step} className="step-in mt-10">
        {step === 0 && (
          <>
            <h2 className="h-display text-3xl md:text-4xl">What are we making?</h2>
            <p className="mt-3 text-lg text-ash">Describe it however it comes out. Subject, mood, meaning, what you've seen that you like.</p>
            <label htmlFor="idea" className="font-ui mt-8 block text-xs uppercase tracking-[0.2em] text-ash">Your idea</label>
            <textarea id="idea" rows={6} value={d.idea} onChange={(e) => set("idea", e.target.value)} placeholder="A raven on a branch, wings spread, a little broken..." className={`${inputCls} mt-2`} aria-invalid={!!errors.idea} aria-describedby={errors.idea ? "idea-err" : undefined} />
            {errors.idea && <p id="idea-err" className="font-ui mt-2 text-xs text-[#e0846b]" role="alert">{errors.idea}</p>}

            <p className="font-ui mt-8 text-xs uppercase tracking-[0.2em] text-ash">Reference photos (optional, up to 5)</p>
            <label className={`mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-brass/70 px-4 py-8 text-center transition-colors hover:border-gold ${d.files.length >= 5 ? "pointer-events-none opacity-40" : ""}`}>
              <span className="font-ui text-xs uppercase tracking-[0.2em] text-gold">Add reference images</span>
              <span className="text-sm text-ash">JPG or PNG, up to 10MB each</span>
              <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
            </label>
            {d.files.length > 0 && (
              <ul className="mt-4 grid grid-cols-5 gap-2">
                {d.files.map((f, i) => (
                  <li key={i} className="relative aspect-square overflow-hidden border border-brass/50">
                    <img src={URL.createObjectURL(f)} alt={`Reference ${i + 1}`} className="h-full w-full object-cover" />
                    <button type="button" onClick={() => set("files", d.files.filter((_, j) => j !== i))} className="absolute right-0 top-0 bg-background/85 px-1.5 text-gold" aria-label={`Remove reference ${i + 1}`}>×</button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="h-display mb-8 text-3xl md:text-4xl">Which style fits?</h2>
            <Choice legend="Style" name="style" options={OPTIONS.style} value={d.style} onChange={(v) => set("style", v)} error={errors.style} />
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="h-display text-3xl md:text-4xl">Where does it go?</h2>
            <p className="mt-3 text-lg text-ash">Tap where it's going, on the diagram or the list.</p>
            <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <BodyDiagram selected={d.placement} onToggle={togglePlacement} />
              <div>
                <p className="font-ui mb-3 text-xs uppercase tracking-[0.2em] text-ash">Placement {d.placement.length > 0 && <span className="text-gold">· {d.placement.length} selected</span>}</p>
                <div className="flex flex-wrap gap-1.5">
                  {placementOptions.map((p) => {
                    const on = d.placement.includes(p);
                    return (
                      <button key={p} type="button" aria-pressed={on} onClick={() => togglePlacement(p)}
                        className={`font-ui border px-2.5 py-1.5 text-[0.72rem] transition-colors ${on ? "border-gold bg-gold text-background" : "border-brass/60 text-foreground/80 hover:border-gold"}`}>
                        {p}
                      </button>
                    );
                  })}
                </div>
                {errors.placement && <p className="font-ui mt-3 text-xs text-[#e0846b]" role="alert">{errors.placement}</p>}
              </div>
            </div>
            <Choice legend="Approximate size" name="size" options={OPTIONS.size} value={d.size} onChange={(v) => set("size", v)} error={errors.size} />
            <label htmlFor="meas" className="font-ui mt-8 block text-xs uppercase tracking-[0.2em] text-ash">Exact measurements, if you know them (optional)</label>
            <input id="meas" type="text" value={d.measurements} onChange={(e) => set("measurements", e.target.value)} placeholder={'e.g. 5" tall'} className={`${inputCls} mt-2`} />
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="h-display mb-8 text-3xl md:text-4xl">A few details</h2>
            <Choice legend="Color or black & gray?" name="color" options={OPTIONS.color} value={d.color} onChange={(v) => set("color", v)} error={errors.color} />
            <Choice legend="Is this your first tattoo?" name="first" options={OPTIONS.first} value={d.first} onChange={(v) => set("first", v)} error={errors.first} />
            <Choice legend="Is it a cover-up?" name="coverup" options={OPTIONS.coverup} value={d.coverup} onChange={(v) => set("coverup", v)} error={errors.coverup} />
            {d.coverup.startsWith("Yes") && <p className="mt-4 text-ash">Add a clear photo of the old tattoo in step 1 so Trent can tell you what's possible.</p>}
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="h-display mb-8 text-3xl md:text-4xl">Budget and timing</h2>
            <Choice legend="Budget range" name="budget" options={OPTIONS.budget} value={d.budget} onChange={(v) => set("budget", v)} error={errors.budget} />
            <p className="mt-4 text-gold">Big piece? Pay over time with Affirm.</p>
            <Choice legend="Timeline" name="timeline" options={OPTIONS.timeline} value={d.timeline} onChange={(v) => set("timeline", v)} error={errors.timeline} />
          </>
        )}

        {step === 5 && (
          <>
            <h2 className="h-display mb-8 text-3xl md:text-4xl">How do I reach you?</h2>
            {([["name", "Name", "text", "name"], ["phone", "Phone", "tel", "tel"], ["email", "Email", "email", "email"]] as const).map(([k, label, type, ac]) => (
              <div key={k} className="mt-5 first:mt-0">
                <label htmlFor={k} className="font-ui block text-xs uppercase tracking-[0.2em] text-ash">{label}</label>
                <input id={k} type={type} autoComplete={ac} value={d[k]} onChange={(e) => set(k, e.target.value)} className={`${inputCls} mt-2`} aria-invalid={!!errors[k]} />
                {errors[k] && <p className="font-ui mt-2 text-xs text-[#e0846b]" role="alert">{errors[k]}</p>}
              </div>
            ))}
            <Choice legend="Best way to reach you" name="contact" options={OPTIONS.contact} value={d.contact} onChange={(v) => set("contact", v)} cols={3} />

            <div className="mt-10 border-t border-brass/30 pt-6 text-base text-ash">
              <p className="font-ui mb-2 text-xs uppercase tracking-[0.2em] text-gold">Your request</p>
              <p>{d.style} · {d.placement.join(", ")} · {d.size} · {d.color} · {d.budget} · {d.timeline}{d.files.length ? ` · ${d.files.length} reference photo${d.files.length > 1 ? "s" : ""}` : ""}</p>
            </div>
            {status === "error" && (
              <p className="font-ui mt-6 border border-[#e0846b]/60 p-4 text-sm text-[#e0846b]" role="alert">
                That didn't go through. Please text Trent at <a href="sms:+16613495440" className="underline">661-349-5440</a> and your idea won't get lost.
              </p>
            )}
          </>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        {step > 0 ? <button type="button" onClick={back} className="btn-ghost">Back</button> : <span />}
        {step < STEPS.length - 1 ? (
          <button type="button" onClick={next} className="btn-gold">Continue</button>
        ) : (
          <button type="submit" disabled={status === "sending"} className="btn-gold disabled:opacity-60">{status === "sending" ? "Sending…" : "Send to Trent"}</button>
        )}
      </div>
    </form>
  );
}
