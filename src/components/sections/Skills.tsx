"use client";

import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/useInView";
import { GsapReveal } from "@/components/ui/GsapReveal";
import { GsapSectionHeading } from "@/components/ui/GsapSectionHeading";
import { SectionAmbientBackground } from "@/components/ui/SectionAmbientBackground";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { skills } from "@/content/skills";

function SkillBar({
  name,
  level,
  animate,
  reducedMotion,
}: {
  name: string;
  level: number;
  animate: boolean;
  reducedMotion: boolean;
}) {
  const scale = reducedMotion || animate ? level / 100 : 0;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="tabular-nums text-secondary">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
        <div
          className="h-full origin-left rounded-full bg-primary motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
          style={{ transform: `scaleX(${scale})` }}
          role="progressbar"
          aria-valuenow={level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={name}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const t = useTranslations("skills");
  const reducedMotion = useReducedMotion();
  const { ref, isInView: animate } = useInView({ threshold: 0.2 });

  const midpoint = Math.ceil(skills.length / 2);
  const columns = [skills.slice(0, midpoint), skills.slice(midpoint)];

  return (
    <section id="skills" className="section-padding relative scroll-mt-20 overflow-hidden bg-surface-muted/50">
      <SectionAmbientBackground />
      <div ref={ref} className="relative z-10 mx-auto max-w-6xl">
        <GsapSectionHeading title={t("title")} description={t("description")} />
        <GsapReveal>
          <div className="section-card grid gap-8 p-8 sm:p-12 md:grid-cols-2">
            {columns.map((column, colIndex) => (
              <div key={colIndex} className="space-y-6">
                {column.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    animate={animate}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            ))}
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
