import Image from "next/image";
import { visibleDemos } from "@/content/demos";
import { Icon } from "./Icon";
import { Container, SectionIntro } from "./Sections";

/** "Demo Websites We Built". Renders nothing until real demo entries exist in src/content/demos.ts. */
export function DemoWebsites() {
  const demos = visibleDemos();
  if (demos.length === 0) return null;

  return (
    <section aria-labelledby="demos-title" className="bg-white">
      <Container className="py-16 sm:py-20">
        <SectionIntro id="demos-title" title="Demo Websites We Built" center>
          <p>These are demo websites built by udoso to show our design and build work. They are demos, not client results.</p>
        </SectionIntro>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((d) => (
            <article key={d.name} className="card flex flex-col overflow-hidden">
              <Image
                src={d.screenshot.src}
                alt={d.screenshot.alt}
                width={d.screenshot.width}
                height={d.screenshot.height}
                loading="lazy"
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full border-b border-brand/10"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="badge badge-light self-start text-sm">Demo Website</p>
                <h3 className="mt-3 text-lg font-bold">{d.name}</h3>
                <p className="mt-1 text-[15px]">Service used: {d.service}</p>
                {d.url && (
                  <a href={d.url} className="link mt-auto inline-flex items-center gap-1.5 pt-5" rel="noopener" target="_blank">
                    View live demo
                    <Icon name="arrow" width={18} height={18} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
