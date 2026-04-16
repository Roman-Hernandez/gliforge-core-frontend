import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Card } from "@/components/ui/card";

export default function ChangelogPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="text-sm font-medium text-text-tertiary">Changelog</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-text-primary">
          Product changes, release notes and frontend milestones.
        </h1>
        <div className="mt-10 space-y-4">
          {[
            { title: "Frontend bootstrap", copy: "Next.js 16 app router, design tokens and auth shell added." },
            { title: "Dashboard foundation", copy: "Project list, icon detail tabs and release modal wired." },
          ].map((entry) => (
            <Card key={entry.title}>
              <p className="font-medium text-text-primary">{entry.title}</p>
              <p className="mt-3 text-sm text-text-secondary">{entry.copy}</p>
            </Card>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
