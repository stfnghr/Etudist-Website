import { IconAnimation } from "@/components/icon-animation";
import { IpadFrame } from "@/components/ipad-frame";
import { siteConfig } from "@/config/site";

const steps = [
  {
    number: "01",
    title: "Import or Scan Your Score",
    body: "Open a PDF or MusicXML file, or scan a paper score with the iPad camera. The piece lands in your library, ready to study.",
    image: "/features/library.png",
    alt: "Étudist library listing Beethoven’s Moonlight Sonata and Mendelssohn’s Rondo Capriccioso, with Choose File and Scan Document options.",
  },
  {
    number: "02",
    title: "Inspect Highlighted Technical Patterns",
    body: "Patterns such as chords, leaps, and octaves are marked across the measures and staves, in color, on the score itself.",
    image: "/features/sectioning-results.png",
    alt: "Rondo Capriccioso in Étudist, with a suggested practice sequence beside pages of the score highlighted by technical pattern.",
  },
  {
    number: "03",
    title: "Practice Targeted Études",
    body: "Each difficult passage is paired with an étude that trains that skill. Choose one and practice it on its own.",
    image: "/features/etude-matching.png",
    alt: "Étudist étude chooser open to Czerny Op. 718 No. 6.",
  },
  {
    number: "04",
    title: "Bookmark & Export Annotated PDFs",
    body: "Keep a passage, turn the page like a book, and export the annotated score as a PDF whenever you want a copy.",
    image: "/features/focused-practice.png",
    alt: "Étudist page-turn reader showing Czerny Op. 718 No. 6, with share and bookmark controls.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section id="overview" className="scroll-mt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-28">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.22em] text-ink uppercase">
              For classical pianists
            </p>
            <h1 className="mt-5 text-4xl leading-[1.12] text-ink sm:text-5xl lg:text-[3.4rem]">
              A Smarter, Deliberate Way to Master Classical Piano
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink/80">
              Étudist breaks complex scores into manageable technical patterns,
              then orders the work from the hardest passage to the easiest and
              pairs each one with an étude that trains it.
            </p>
            <a
              href={siteConfig.testFlightUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm text-paper transition-opacity hover:opacity-90"
            >
              Join TestFlight Beta
            </a>
            <p className="mt-4 text-sm text-ink/80">
              Currently in beta for iPad, through TestFlight.
            </p>
          </div>
          <IconAnimation />
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 border-t border-ink/15"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <p className="text-xs tracking-[0.22em] text-ink uppercase">
            How it works
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight text-ink sm:text-4xl">
            From the first page to a passage you can practice.
          </h2>

          <ol className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2">
            {steps.map((step) => (
              <li key={step.number} className="border-t border-ink/15 pt-6">
                <p className="font-serif text-sm tracking-[0.18em] text-ink/80">
                  {step.number}
                </p>
                <h3 className="mt-3 text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 max-w-md leading-7 text-ink/80">{step.body}</p>
                <div className="mt-6">
                  <IpadFrame
                    src={step.image}
                    alt={step.alt}
                    sizes="(min-width: 1024px) 480px, (min-width: 640px) 45vw, 90vw"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
