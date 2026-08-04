import { IStack } from "@/data";
import React from "react";

interface IStackPanels {
  languagesAndFrameworks: IStack[];
  toolsAndOthers: IStack[];
}

const StackCard = ({ title, items }: { title: string; items: IStack[] }) => (
  <div className="border rounded-xl p-5">
    <span className="text-xl font-bold">{title}</span>
    {/* Plain labels, not chips — nothing here is clickable, so nothing should look it. */}
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3.5">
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

const StackPanels = ({
  languagesAndFrameworks,
  toolsAndOthers,
}: IStackPanels) => (
  <>
    <StackCard title="Languages & Frameworks" items={languagesAndFrameworks} />
    <StackCard title="Tools & Others" items={toolsAndOthers} />
  </>
);

export default StackPanels;
