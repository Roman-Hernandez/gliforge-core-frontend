import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Card } from "@/components/ui/card";

export default function DocsPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="text-sm font-medium text-text-tertiary">Docs</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-text-primary">
          Docs are coming online next.
        </h1>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Getting started", "Authentication", "Publishing"].map((item) => (
            <Card key={item}>
              <p className="font-medium text-text-primary">{item}</p>
              <p className="mt-3 text-sm text-text-secondary">Structured docs stub ready for content.</p>
            </Card>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
