import { Tags } from "@/components/ui/section";
import { skills } from "@/data/skills";

export function Expertise() {
  return (
    <div className="border-b border-line">
      {skills.map((s) => (
        <div key={s.category} className="reveal grid gap-4 border-t border-line py-8 md:grid-cols-[18rem_1fr]">
          <h3 className="font-medium">{s.category}</h3>
          <Tags items={s.items} />
        </div>
      ))}
    </div>
  );
}
