"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Mail, MessageCircle, Send } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import HeroBackgroundImage from "../../components/HeroBackgroundImage";

const contactTopics = [
  "Demander un stage",
  "Lancer un projet",
  "Organiser une formation",
  "Demander un talent",
  "Parler à un expert",
];
const contactSubjects = [...contactTopics, "Autre"];

export default function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState("");
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState(false);
  const topicMenuRef = useRef<HTMLDivElement>(null);
  const topicTriggerRef = useRef<HTMLButtonElement>(null);
  const topicOptionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!isTopicMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!topicMenuRef.current?.contains(event.target as Node)) {
        setIsTopicMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isTopicMenuOpen]);

  const openTopicMenu = () => {
    setIsTopicMenuOpen(true);
    window.setTimeout(() => topicOptionRefs.current[0]?.focus(), 0);
  };

  return (
    <div className="min-h-screen bg-[var(--papo-background)] text-white">
      <Navbar />
      <section
        aria-labelledby="contact-hero-title"
        className="relative w-full overflow-hidden border-b border-white/10 bg-[var(--papo-background)] py-14 sm:py-16 lg:py-40 text-white"
      >
        <HeroBackgroundImage
          src="/images/herosections/contact.jpg"
          alt="Contactez l’équipe PAPO"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[var(--papo-orange)]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-136 rounded-[100%] bg-white/2"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-104 w-120 rounded-tl-[120px] rounded-full bg-[var(--papo-orange)]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <nav
                aria-label="Fil d'Ariane"
                className="text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <ol className="flex items-center space-x-2">
                  <li>
                    <Link
                      href="/#top"
                      className="text-gray-400 transition-colors hover:text-white"
                    >
                      ACCUEIL
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-gray-600">
                    &gt;
                  </li>
                  <li className="text-[var(--papo-green)]" aria-current="page">
                    CONTACT
                  </li>
                </ol>
              </nav>

              <h1
                id="contact-hero-title"
                className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-tight"
              >
                Contactez-nous
              </h1>

              <p className="max-w-md text-base leading-7 text-gray-300">
                Nous serions ravis d’échanger avec vous. Que vous ayez une
                question sur nos services, nos tarifs ou autre, notre équipe est
                prête à répondre à toutes vos interrogations.
              </p>
            </div>

          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--papo-green)]">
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
          <aside className="rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--papo-orange)]/10 text-[var(--papo-orange)]">
              <MessageCircle aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold">
              Comment pouvons-nous vous aider ?
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-400">
              Choisissez le sujet qui correspond le mieux à votre demande.
            </p>
            <ul className="mt-6 space-y-3">
              {contactTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--papo-orange)]" />
                  {topic}
                </li>
              ))}
            </ul>
          </aside>

          <section className="rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Mail aria-hidden="true" className="h-5 w-5 text-[var(--papo-orange)]" />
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[var(--papo-background)] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)]"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[var(--papo-background)] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)]"
                    required
                  />
                </label>
              </div>

              <div ref={topicMenuRef} className="relative">
                <span
                  id="contact-subject-label"
                  className="block text-sm text-gray-300"
                >
                  Sujet
                </span>
                <input
                  type="hidden"
                  name="subject"
                  value={selectedTopic}
                />
                <button
                  ref={topicTriggerRef}
                  type="button"
                  aria-labelledby="contact-subject-label contact-subject-value"
                  aria-haspopup="listbox"
                  aria-expanded={isTopicMenuOpen}
                  aria-controls="contact-subject-options"
                  onClick={() =>
                    isTopicMenuOpen
                      ? setIsTopicMenuOpen(false)
                      : openTopicMenu()
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "ArrowDown" ||
                      event.key === "ArrowUp"
                    ) {
                      event.preventDefault();
                      if (isTopicMenuOpen) {
                        const selectedIndex =
                          contactSubjects.indexOf(selectedTopic);
                        const nextIndex =
                          event.key === "ArrowDown"
                            ? (selectedIndex + 1) % contactSubjects.length
                            : (selectedIndex - 1 + contactSubjects.length) %
                              contactSubjects.length;
                        topicOptionRefs.current[nextIndex]?.focus();
                      } else {
                        openTopicMenu();
                      }
                    }
                    if (event.key === "Escape") setIsTopicMenuOpen(false);
                  }}
                  className="mt-2 flex w-full items-center justify-between rounded-xl border border-white/10 bg-[var(--papo-background)] px-4 py-3 text-left text-white outline-none transition hover:border-white/20 focus:border-[var(--papo-orange)] focus-visible:ring-2 focus-visible:ring-[var(--papo-orange)]"
                >
                  <span
                    id="contact-subject-value"
                    className={selectedTopic ? "text-white" : "text-gray-500"}
                  >
                    {selectedTopic || "Choisissez un sujet"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-gray-400 transition-transform ${
                      isTopicMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isTopicMenuOpen && (
                  <ul
                    id="contact-subject-options"
                    role="listbox"
                    aria-labelledby="contact-subject-label"
                    className="absolute left-0 right-0 top-full z-20 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-white/10 bg-[var(--papo-surface-raised)] p-2 shadow-2xl shadow-black/40"
                  >
                    {contactSubjects.map((topic, index) => (
                      <li key={topic} role="presentation">
                        <button
                          ref={(element) => {
                            topicOptionRefs.current[index] = element;
                          }}
                          type="button"
                          role="option"
                          aria-selected={selectedTopic === topic}
                          onClick={() => {
                            setSelectedTopic(topic);
                            setIsTopicMenuOpen(false);
                            topicTriggerRef.current?.focus();
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "ArrowDown") {
                              event.preventDefault();
                              topicOptionRefs.current[
                                (index + 1) % contactSubjects.length
                              ]?.focus();
                            }
                            if (event.key === "ArrowUp") {
                              event.preventDefault();
                              topicOptionRefs.current[
                                (index - 1 + contactSubjects.length) %
                                  contactSubjects.length
                              ]?.focus();
                            }
                            if (event.key === "Escape") {
                              setIsTopicMenuOpen(false);
                              topicTriggerRef.current?.focus();
                            }
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--papo-orange)] ${
                            selectedTopic === topic
                              ? "bg-[var(--papo-orange)]/15 text-[var(--papo-orange)]"
                              : "text-gray-200 hover:bg-white/10"
                          }`}
                        >
                          {topic}
                          {selectedTopic === topic && (
                            <Check
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0"
                            />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <label className="block text-sm text-gray-300">
                Votre message
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Décrivez votre demande..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[var(--papo-background)] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-[var(--papo-orange)]"
                  required
                />
              </label>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--papo-orange)] px-5 py-3 font-semibold text-[var(--papo-background)] transition hover:bg-[var(--papo-orange-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--papo-orange)]"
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
      </div>

      <section
        aria-labelledby="contact-address-title"
        className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <div className="mb-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--papo-orange)]">
            Nous trouver
          </p>
          <h2
            id="contact-address-title"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Notre adresse
          </h2>
          <p className="mt-3 text-sm text-gray-300 sm:text-base">
            Université de Yaoundé I, Yaoundé, Cameroun
          </p>
          <Link
            href="https://www.google.com/maps?q=3.85876,11.50048"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-[var(--papo-green)] underline underline-offset-4 transition-colors hover:text-white"
          >
            Ouvrir dans Google Maps
          </Link>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[var(--papo-surface-raised)] sm:aspect-video">
          <iframe
            title="Carte de l’Université de Yaoundé I"
            src="https://maps.google.com/maps?q=3.85876,11.50048&z=16&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </section>

      <section
        aria-labelledby="contact-options-title"
        className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <div className="mb-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--papo-green)]">
            Restons en contact
          </p>
          <h2
            id="contact-options-title"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Nous contacter
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="mailto:support@papo.com"
            className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/3 p-5 transition-colors hover:border-[var(--papo-orange)]/50 hover:bg-white/5"
          >
            <Mail
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--papo-orange)]"
            />
            <span>
              <span className="block text-sm font-semibold text-white">
                Support
              </span>
              <span className="mt-1 block break-all text-sm text-gray-300">
                support@papo.com
              </span>
            </span>
          </Link>

          <Link
            href="mailto:contact@papo.com"
            className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/3 p-5 transition-colors hover:border-[var(--papo-orange)]/50 hover:bg-white/5"
          >
            <Mail
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--papo-orange)]"
            />
            <span>
              <span className="block text-sm font-semibold text-white">
                E-mail
              </span>
              <span className="mt-1 block break-all text-sm text-gray-300">
                contact@papo.com
              </span>
            </span>
          </Link>

          <Link
            href="https://wa.me/237691161721"
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/3 p-5 transition-colors hover:border-[var(--papo-green)]/50 hover:bg-white/5 sm:col-span-2 lg:col-span-1"
          >
            <MessageCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--papo-green)]"
            />
            <span>
              <span className="block text-sm font-semibold text-white">
                WhatsApp
              </span>
              <span className="mt-1 block text-sm text-gray-300">
                +237 691 161 721
              </span>
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
