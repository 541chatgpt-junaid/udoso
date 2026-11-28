import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { Container, PageHero } from "./Sections";
import { breadcrumbSchema, graph } from "@/lib/seo";

export function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
}) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero title={title} crumbs={crumbs}>
        <p>Last updated: {updated}</p>
      </PageHero>
      <Container className="py-14 sm:py-16">
        <div className="prose-legal max-w-3xl text-[17px]">{children}</div>
      </Container>
    </>
  );
}
