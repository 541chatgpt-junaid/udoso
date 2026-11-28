import Image from "next/image";
import { visibleDemos } from "@/content/demos";
import { Icon } from "./Icon";
import { Container, SectionIntro } from "./Sections";

/** Branded preview used when no real screenshot exists in the repository. */
function DemoPreview({ name, service }: { name: string; service: string }) {
  return (
    <div aria-hidden="true" className="bg-dark-gradient relative overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-magenta" />
        <span className="h-2 w-2 rounded-full bg-violet" />
        <span className="h-2 w-2 rounded-full bg-white/40" />
        <span className="ml-3 h-2 flex-1 rounded-full bg-white/10" />
      </div>
      <div className="relative flex aspect-[16/8] flex-col justify-center px-6">
        <div className="hero-glow -right-16 -top-20 h-56 w-56 opacity-50" />
        <p className="relative font-heading text-2xl font-extrabold leading-tight text-white">{name}</p>
        <p className="relative mt-2 text-sm font-semibold text-white/80">{service}</p>
      </div>
    </div>
  );
}

/** "Demo Websites We Built": honest demo cards, no results or client claims. */
export function DemoWebsites() {
  const demos = visibleDemos();
  if (demos.length === 0) return null;

  return (
    <section aria-labelledby="demos-title" className="bg-white">
      <Container className="py-16 sm:py-20">
        <SectionIntro id="demos-title" title="Demo Websites We Built" center>
          <p>Examples of website demos we built so businesses could see the design before paying.</p>
        </SectionIntro>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((d) => (
            <article key={d.url} className="card flex flex-col overflow-hidden">
              {d.screenshot ? (
                <Image
                  src={d.screenshot.src}
                  alt={d.screenshot.alt}
                  width={d.screenshot.width}
                  height={d.screenshot.height}
                  loading="lazy"
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full border-b border-brand/10"
                />
              ) : (
                <DemoPreview name={d.name} service={d.service} />
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="badge badge-light self-start text-sm">Demo Website</p>
                <h3 className="mt-3 text-xl font-bold">{d.name}</h3>
                <p className="mt-1">{d.summary}</p>
                <p className="mt-auto pt-5">
                  <a href={d.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                    View Demo
                    <Icon name="arrow" width={18} height={18} />
                    <span className="sr-only">: {d.name} (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
