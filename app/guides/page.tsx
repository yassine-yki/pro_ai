import { ArrowRight } from "lucide-react";
import { getAllGuides } from "@/lib/data";

export const metadata = { title: "Guides — AI Atlas" };

export default function GuidesPage() {
  const guides = getAllGuides();

  return (
    <section className="py-20">
      <div className="container-content">
        <h1 className="mb-3 font-display text-[40px]">Guides</h1>
        <p className="mb-12 text-base leading-relaxed text-text-secondary">
          Practical reference material: how to start, how to read papers, how to use math notation,
          and honest answers to common questions.
        </p>

        <div className="flex flex-col gap-4">
          {guides.map((guide, i) => (
            <div key={guide.slug} className="card flex items-center gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-text-secondary">
                {i + 1}
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-[17px] font-semibold">{guide.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{guide.description}</p>
              </div>
              <ArrowRight size={20} className="shrink-0 text-text-secondary" />
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-surface p-6 text-center">
          <p className="mb-2 text-sm text-text-secondary">
            Guide content will be written as MDX files — see the setup instructions for details.
          </p>
          <p className="text-sm font-medium text-accent">
            Each guide will be a full, readable article with the same design as module pages.
          </p>
        </div>
      </div>
    </section>
  );
}
