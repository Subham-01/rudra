type PolicySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type PolicyPageProps = {
  title: string;
  intro: string;
  sections: PolicySection[];
};

export default function PolicyPage({ title, intro, sections }: PolicyPageProps) {
  return (
    <main className="min-h-screen bg-neutral-950 px-4 pb-16 pt-32 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-amber-300">
          Hotel Rudra Regency · Motihari
        </p>
        <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h1>
        <p className="mt-5 text-base leading-8 text-neutral-300">{intro}</p>
        <p className="mt-3 text-sm text-neutral-500">Last updated: 30 December 2026</p>

        <div className="mt-10 space-y-5">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-white/10 bg-neutral-900/80 p-5 sm:p-7"
            >
              <h2 className="text-xl font-semibold text-amber-200">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-sm leading-7 text-neutral-300 sm:text-base">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-300 sm:text-base">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-6 rounded-2xl border border-amber-300/15 bg-amber-300/[0.04] p-5 sm:p-7">
          <h2 className="text-xl font-semibold text-amber-200">Contact us</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-300 sm:text-base">
            For questions about this policy, a reservation, or a payment, contact Hotel Rudra Regency:
          </p>
          <p className="mt-3 text-sm leading-7 text-neutral-300 sm:text-base">
            <a className="text-amber-200 hover:text-amber-100" href="mailto:info@rudraregency.com">
              info@rudraregency.com
            </a>
            {" · "}
            <a className="text-amber-200 hover:text-amber-100" href="tel:+918651600015">
              +91 8651600015
            </a>
          </p>
          <p className="mt-2 text-sm leading-7 text-neutral-400">
            Chandrahiya, Motihari, Chararhiya, Bihar 845401, India
          </p>
        </section>
      </div>
    </main>
  );
}
