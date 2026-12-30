"use client";

import type { FormEvent } from "react";
import { Send } from "lucide-react";

type ProfileMessageFormProps = {
  memberName: string;
  email: string;
};

export default function ProfileMessageForm({
  memberName,
  email,
}: ProfileMessageFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = formData.get("subject")?.toString() || `Prise de contact - ${memberName}`;
    const body = [
      `Nom : ${formData.get("name")}`,
      `E-mail : ${formData.get("senderEmail")}`,
      `Téléphone : ${formData.get("phone") || "Non renseigné"}`,
      "",
      "Message :",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const fieldClassName =
    "w-full rounded-lg border border-white/15 bg-[var(--papo-light-field)] px-3 py-2.5 text-sm text-[var(--papo-surface-raised)] outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-green)]";

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor="profile-name">Votre nom</label>
        <input
          required
          id="profile-name"
          name="name"
          autoComplete="name"
          className={fieldClassName}
          placeholder="Votre nom*"
        />
        <label className="sr-only" htmlFor="profile-phone">Téléphone</label>
        <input
          id="profile-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={fieldClassName}
          placeholder="Téléphone"
        />
        <label className="sr-only" htmlFor="profile-email">Votre e-mail</label>
        <input
          required
          id="profile-email"
          type="email"
          name="senderEmail"
          autoComplete="email"
          className={fieldClassName}
          placeholder="Votre e-mail*"
        />
        <label className="sr-only" htmlFor="profile-subject">Objet</label>
        <input
          required
          id="profile-subject"
          name="subject"
          className={fieldClassName}
          placeholder="Objet*"
        />
      </div>
      <label className="sr-only" htmlFor="profile-message">Votre message</label>
      <textarea
        required
        id="profile-message"
        name="message"
        rows={4}
        className={`${fieldClassName} resize-y`}
        placeholder="Écrire un message..."
      />
      <label className="flex items-start gap-2 text-xs leading-5 text-gray-300">
        <input required type="checkbox" className="mt-1 accent-[var(--papo-green)]" />
        <span>J’accepte que ce message soit transmis par l’équipe.</span>
      </label>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--papo-palette-062d23)] px-5 py-3 text-xs font-bold uppercase text-white transition hover:bg-[var(--papo-palette-0a4a38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--papo-green)]"
      >
        Envoyer le message
        <Send size={15} aria-hidden="true" />
      </button>
      <p className="text-center text-[11px] leading-relaxed text-gray-300">
        L’envoi ouvre votre application de messagerie avec le message prérempli.
      </p>
    </form>
  );
}
