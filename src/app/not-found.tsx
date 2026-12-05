import Link from "next/link";
import { Container } from "@/components/Sections";

export const metadata = { title: { absolute: "Page Not Found | udoso Digital Marketing" }, robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-lg">Sorry, we could not find that page.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Go to the homepage</Link>
        <Link href="/services/" className="btn btn-outline">View Services</Link>
      </div>
    </Container>
  );
}
