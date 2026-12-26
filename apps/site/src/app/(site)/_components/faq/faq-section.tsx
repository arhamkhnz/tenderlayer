import { ArrowUpRight, Minus, Plus } from "@keyline-icons/react";

import { repositoryUrl } from "../../_lib/github";
import NavigationLink from "../shared/navigation-link";

const questions = [
  {
    question: "Who is TenderLayer for?",
    lead: "For teams managing work after a tender win.",
    answer:
      "We built TenderLayer to help you see who’s assigned to each site, what they’re owed and which invoices are still unpaid.",
  },
  {
    question: "Is TenderLayer free and open source?",
    lead: "The current alpha is free to download.",
    answer:
      "The source code is public on GitHub, where you can see how the app works, suggest a change or contribute a fix.",
    link: { href: repositoryUrl, label: "View source on GitHub" },
  },
  {
    question: "Can I find and submit tenders?",
    lead: "Not yet.",
    answer:
      "TenderLayer focuses on contracts you’ve already won. We plan to add tools for finding tenders, checking eligibility and tracking submission deadlines.",
    link: { href: "/roadmap", label: "See the roadmap" },
  },
  {
    question: "Can I track my bid submissions?",
    lead: "Yes, with TenderLayer Tracker for Chrome.",
    answer:
      "When GeM confirms a submission, Tracker saves the bid reference and time in your browser. You can review daily totals and export your history as a CSV. You don’t need a TenderLayer account or the desktop app.",
    link: { href: "/#tracker", label: "Explore TenderLayer Tracker" },
  },
  {
    question: "Where is my data stored?",
    lead: "On your computer.",
    answer:
      "The desktop app saves your records in a local SQLite database. You choose where to save any backups you export.",
    link: { href: "/privacy", label: "Read our privacy policy" },
  },
  {
    question: "Can I work offline?",
    lead: "Yes, even without an account.",
    answer:
      "Once you install TenderLayer, you can look up contracts and employee records without an internet connection.",
  },
  {
    question: "How do I back up my data?",
    lead: "Open Backup & restore in the desktop app.",
    answer:
      "Save all your organizations in one unencrypted file and keep it somewhere secure. Restore it from the same menu or the welcome screen.",
    link: { href: "/docs#backups", label: "Read the backup guide" },
  },
  {
    question: "Is TenderLayer ready for production?",
    lead: "Not yet.",
    answer: "TenderLayer is in early alpha. Payroll and invoicing are still previews.",
  },
  {
    question: "Which platforms are supported?",
    lead: "TenderLayer runs on macOS and Windows.",
    answer: "Choose the Apple silicon or Intel download for your Mac. On Windows, you’ll need an x64 processor.",
    link: { href: "/downloads", label: "Find your download" },
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="grid scroll-mt-28 items-start gap-y-6 bg-white text-neutral-800 md:scroll-mt-36 lg:grid-cols-12 lg:gap-x-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 lg:sticky lg:top-(--sticky-offset) lg:col-span-5 lg:block">
        <h2 id="faq-title" className="home-heading">
          Questions <span className="text-neutral-500 lg:block">&amp; answers.</span>
        </h2>
        <a
          href={`${repositoryUrl}/issues/new`}
          className="animated-link inline-flex min-h-11 items-center gap-1.5 text-sm text-neutral-600 hover:text-blue-700 md:text-base lg:mt-4"
        >
          <span className="animated-underline">Ask on GitHub</span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
      <div className="divide-y divide-neutral-200 border-b border-neutral-200 lg:col-span-7 lg:[&>details:first-child>summary]:pt-0.5">
        {questions.map(({ question, lead, answer, link }, index) => (
          <details key={question} open={index === 0} className="group animated-details">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg leading-snug tracking-tight transition-colors hover:text-blue-700 focus-visible:outline-blue-700 md:py-6 md:text-xl [&::-webkit-details-marker]:hidden">
              {question}
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 text-neutral-500 transition-colors group-open:text-blue-700 group-hover:text-blue-700"
              >
                <Plus className="size-5 group-open:hidden" />
                <Minus className="hidden size-5 group-open:block" />
              </span>
            </summary>
            <div className="max-w-[66ch] pb-6 pr-4 leading-relaxed text-pretty text-neutral-600 md:pr-10">
              <p>
                <span className="text-neutral-800">{lead}</span> {answer}
              </p>
              {link && (
                <NavigationLink
                  href={link.href}
                  className="animated-link mt-4 inline-flex items-center gap-1 text-sm text-neutral-800 hover:text-blue-700"
                >
                  <span className="animated-underline">{link.label}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </NavigationLink>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
