"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = "idle" | "sending" | "success" | "error";

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

const fieldClass =
  "mt-2 w-full rounded-2xl border border-ivory/20 bg-charcoal px-4 py-3 text-base text-ivory focus:border-ivory focus:outline-none aria-[invalid=true]:border-bordeaux-soft sm:text-sm";
const labelClass = "block text-xs uppercase tracking-[0.2em] text-ash";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = "Veuillez renseigner votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Veuillez renseigner une adresse email valide.";
    }
    if (!form.subject.trim()) nextErrors.subject = "Veuillez préciser l'objet du message.";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Votre message doit contenir au moins 10 caractères.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;

    setStatus("sending");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setServerError(data.error ?? "Le message n'a pas pu être envoyé. Merci de réessayer.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="border border-bordeaux/50 bg-charcoal p-8">
        <CircleCheck className="h-7 w-7 text-bordeaux-soft" aria-hidden="true" />
        <h3 className="mt-4 font-display font-bold uppercase tracking-tight text-3xl text-ivory">Message envoyé</h3>
        <p className="mt-3 text-sm leading-relaxed text-ash">
          Merci {form.name}. Votre message « {form.subject} » a bien été transmis à Imelda
          BATAMOUSSI, qui vous répondra à l’adresse {form.email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm(EMPTY_FORM);
            setErrors({});
          }}
          className="mt-6 min-h-11 rounded-full border border-ivory/25 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-ivory hover:border-bordeaux"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="name" className={labelClass}>
          Nom complet
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={fieldClass}
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-xs text-bordeaux-soft">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Adresse email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={fieldClass}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-bordeaux-soft">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          Objet du message
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={fieldClass}
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1.5 text-xs text-bordeaux-soft">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={fieldClass}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-bordeaux-soft">
            {errors.message}
          </p>
        )}
      </div>

      {/* Champ piège anti-spam : invisible pour les visiteurs */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === "error" && serverError && (
        <p role="alert" className="border-l border-bordeaux-soft pl-4 text-sm text-ivory">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 rounded-full border border-ivory bg-ivory px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-obsidian transition-colors hover:border-bordeaux hover:bg-bordeaux hover:text-ivory disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
    </form>
  );
}
