import Link from "next/link";

import { ArrowUpRight } from "@keyline-icons/react";

import { repositoryUrl } from "../../_lib/github";
import SectionLabel from "../shared/section-label";

const questions = [
  {
    question: "Who is TenderLayer for?",
    answer:
      "TenderLayer is for teams that manage work after winning a tender. It brings contract dates, staffing, payroll and billing together so you can follow the work from award to payment.",
  },
  {
    question: "Can I find or submit tenders here?",
    answer:
      "The current version focuses on contracts you’ve already won. Tracking upcoming bids, checking eligibility and preparing submissions are on the roadmap.",
    link: { href: "/roadmap", label: "Explore the roadmap" },
  },
  {
    question: "Can I work offline?",
    answer:
      "Yes. TenderLayer stores your records on your computer. You can look up a contract or check an employee’s details without an internet connection.",
  },
  {
    question: "How do I back up my records?",
    answer:
      "Open Backup & restore in the desktop app to save a copy of your data. You can restore it from the same menu or the welcome screen. Backup files are unencrypted, so keep them somewhere secure.",
  },
  {
    question: "Which computers can run TenderLayer?",
    answer: "TenderLayer runs on Macs with Apple silicon or Intel processors and on Windows PCs with x64 processors.",
    link: { href: "/downloads", label: "See all downloads" },
  },
  {
    question: "Is TenderLayer ready for everyday use?",
    answer:
      "TenderLayer is in early alpha. Some screens still show sample data, and some forms are previews. Try it with test records and keep your existing system in place for live work.",
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="grid scroll-mt-28 items-start gap-y-8 md:scroll-mt-36 lg:grid-cols-12 lg:gap-x-3"
    >
      <div className="lg:col-span-5">
        <SectionLabel icon={<path d="M1 1h1V0h3v1h1v2H5v1H4v1H3V3h2V1H2v1H1zM3 6h1v1H3z" />}>FAQ</SectionLabel>
        <h2
          id="faq-title"
          className="mt-6 text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.08] font-light tracking-[-0.045em] font-features-['ss02','ss03']"
        >
          Frequently asked <span className="lg:block">questions.</span>
        </h2>
        <a
          href={`${repositoryUrl}/issues/new`}
          className="animated-link mt-5 inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-blue-700"
        >
          <span className="animated-underline">Ask a question on GitHub</span>
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
      <div className="divide-y border-y lg:col-span-7">
        {questions.map(({ question, answer, link }) => (
          <details key={question} name="tenderlayer-faq" className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg leading-snug tracking-tight transition-colors hover:text-blue-700 focus-visible:outline-blue-700 md:py-6 md:text-xl [&::-webkit-details-marker]:hidden">
              {question}
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 stroke-current" strokeWidth="1.5">
                <path d="M2 10h16" />
                <path
                  d="M10 2v16"
                  className="origin-center transition-transform group-open:rotate-90 motion-reduce:transition-none"
                />
              </svg>
            </summary>
            <div className="max-w-[64ch] pb-6 pr-6 leading-relaxed text-neutral-600">
              <p>{answer}</p>
              {link && (
                <Link
                  href={link.href}
                  className="animated-link animated-underline mt-3 text-sm text-foreground hover:text-blue-700"
                >
                  {link.label}
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
