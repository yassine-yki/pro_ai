"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { getAllResources, getResourceTypes } from "@/lib/data";
import { FilterPills } from "@/components/ui/FilterPills";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function ResourcesPage() {
  const { locale, t } = useLanguage();
  const fr = locale === "fr";
  const resources = getAllResources();
  const types = getResourceTypes();
  const [typeFilter, setTypeFilter] = useState("All");
  const [freeOnly, setFreeOnly] = useState(false);

  const filtered = resources.filter((r) => {
    if (typeFilter !== "All" && r.type !== typeFilter) return false;
    if (freeOnly && !r.free) return false;
    return true;
  });

  return (
    <section className="py-20">
      <div className="container-content">
        <h1 className="mb-3 font-display text-[40px]">{t("resources")}</h1>
        <p className="mb-8 text-base leading-relaxed text-text-secondary">
          {fr ? "Une sélection raisonnée de cours, outils, blogs et communautés, chacun retenu pour un usage pédagogique précis." : "Curated courses, tools, blogs, and communities — each one hand-picked with a specific use case in mind."}
        </p>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          <FilterPills options={types} selected={typeFilter} onChange={setTypeFilter} />
          <button
            onClick={() => setFreeOnly(!freeOnly)}
            className={`pill ${freeOnly ? "pill-active" : ""}`}
            style={freeOnly ? { backgroundColor: "#059669", borderColor: "#059669", color: "white" } : undefined}
          >
            {t("freeOnly")}
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {filtered.map((r) => (
            <div key={r.id} className="card">
              <div className="mb-2 flex items-start justify-between gap-4">
                <h3 className="text-base font-semibold text-text">
                  {r.starred && <span className="mr-1 text-advanced">★</span>}
                  {r.name}
                </h3>
                <div className="flex shrink-0 gap-1.5">
                  <span className="tag">{r.type}</span>
                  <span className="tag">{r.level}</span>
                  <span className={`tag ${r.free ? "tag-accent" : ""}`} style={r.free ? { borderColor: "#059669", color: "#059669", background: "transparent" } : undefined}>
                    {r.free ? t("free") : t("paid")}
                  </span>
                </div>
              </div>
              <p className="mb-2 text-sm leading-relaxed text-text-secondary">{r.description}</p>
              <div className="mb-2 text-[13px]">
                <strong>{t("bestFor")}:</strong>{" "}
                <span className="text-text-secondary">{r.bestFor}</span>
              </div>
              <a
                href={r.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent no-underline hover:underline"
              >
                {t("visitResource")} <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
