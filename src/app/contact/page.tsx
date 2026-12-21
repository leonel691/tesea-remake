import { Mail, MessageCircle, Send } from "lucide-react";
import Navbar from "../../components/Navbar";

const contactTopics = [
  "Demander un stage",
  "Lancer un projet",
  "Organiser une formation",
  "Demander un talent",
  "Parler à un expert",
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#070a14] text-white">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F28837]">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Parlons de votre prochain projet.
          </h1>
          <p className="mt-4 text-base leading-7 text-gray-300">
            Une question, une idée ou un besoin ? Présentez-nous votre demande
            avec le formulaire ci-dessous.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F28837]/10 text-[#F28837]">
              <MessageCircle aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold">Comment pouvons-nous vous aider ?</h2>
            <p className="mt-2 text-sm leading-6 text-gray-400">
              Choisissez le sujet qui correspond le mieux à votre demande.
            </p>
            <ul className="mt-6 space-y-3">
              {contactTopics.map((topic) => (
                <li key={topic} className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F28837]" />
                  {topic}
                </li>
              ))}
            </ul>
          </aside>

          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Mail aria-hidden="true" className="h-5 w-5 text-[#F28837]" />
              <h2 className="text-xl font-semibold">Envoyez-nous un message</h2>
            </div>

            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm text-gray-300">
                  Nom
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Votre nom"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a14] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[#F28837]"
                    required
                  />
                </label>
                <label className="block text-sm text-gray-300">
                  Adresse e-mail
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a14] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[#F28837]"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm text-gray-300">
                Sujet
                <select
                  name="subject"
                  defaultValue=""
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#070a14] px-4 py-3 text-white outline-none transition focus:border-[#F28837]"
                  required
                >
                  <option value="" disabled>
                    Choisissez un sujet
                  </option>
                  {contactTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm text-gray-300">
                Votre message
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Décrivez votre demande..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#070a14] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[#F28837]"
                  required
                />
              </label>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28837] px-5 py-3 font-semibold text-[#070a14] transition hover:bg-[#ff9b50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28837]"
              >
                Envoyer le message
                <Send aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-4 text-xs text-gray-500">
              L’envoi du formulaire n’est pas encore connecté.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
