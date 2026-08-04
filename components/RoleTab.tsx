import { IRole, IStack } from "@/data";
import React from "react";

interface IRoleTab {
  role: IRole;
  company: string;
  languagesAndFrameworks: IStack[];
  toolsAndOthers: IStack[];
}

const SkillGroup = ({ name, items }: { name: string; items: IStack[] }) => {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] text-muted-foreground">{name}</span>
      {/* Plain labels, not chips — nothing here is clickable, so nothing should look it. */}
      <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-3.5">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2 text-muted-foreground"
          >
            <span className="shrink-0 text-foreground/70">{item.icon}</span>
            <span className="text-[13.5px]">{item.label}</span>
          </li>
        ))}
      </ul>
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
          />
          <SkillGroup name="Tools & Others" items={toolsAndOthers} />
        </div>
      </section>
    </div>
  );
};

export default RoleTab;
