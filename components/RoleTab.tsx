import { IRole, IStack } from "@/data";
import React from "react";

interface IRoleTab {
  role: IRole;
  company: string;
  languagesAndFrameworks: IStack[];
  toolsAndOthers: IStack[];
}

const SkillGroup = ({
  name,
  items,
  chipClass,
}: {
  name: string;
  items: IStack[];
  chipClass: string;
}) => {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] text-muted-foreground">{name}</span>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item.label}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[13.5px] ${chipClass}`}
          >
            {item.icon}
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

const RoleTab = (props: IRoleTab) => {
  const { role, company, languagesAndFrameworks, toolsAndOthers } = props;

  return (
    <div className="flex flex-col">
      <section className="border-b px-6 py-6">
        <h2 className="text-xl font-bold">{role.title}</h2>
        <p className="mt-0.5 text-muted-foreground">
          {company}
          {role.duration ? ` · ${role.duration}` : ""}
        </p>
        <p className="mt-4 leading-relaxed">{role.summary}</p>
      </section>

      <section className="border-b px-6 py-6">
        <h3 className="font-bold">What I did</h3>
        <ul className="mt-3 flex flex-col gap-3">
          {role.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span
                aria-hidden
                className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground"
              />
              <span className="leading-relaxed text-muted-foreground">
                {highlight}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-b px-6 py-6">
        <h3 className="font-bold">Skills used</h3>
        <div className="mt-4 flex flex-col gap-5">
          <SkillGroup
            name="Languages & Frameworks"
            items={languagesAndFrameworks}
            chipClass="bg-slate-800"
          />
          <SkillGroup
            name="Tools & Others"
            items={toolsAndOthers}
            chipClass="bg-stone-800"
          />
        </div>
      </section>
    </div>
  );
};

export default RoleTab;
