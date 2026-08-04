import { IStack } from "@/data";
import React from "react";

interface IStackPanels {
  languagesAndFrameworks: IStack[];
  toolsAndOthers: IStack[];
}

const StackCard = ({
  title,
  items,
  chipClass,
}: {
  title: string;
  items: IStack[];
  chipClass: string;
}) => (
  <div className="border rounded-xl p-3 py-5">
    <div className="flex flex-col gap-2">
      <span className="text-xl font-bold">{title}</span>
      <div className="flex gap-2 flex-wrap mt-2">
        {items.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2 rounded-full py-1 px-2 sm:py-1.5 sm:px-3 transition-colors duration-300 hover:bg-foreground hover:text-background cursor-pointer ${chipClass}`}
          >
            {item.icon}
            <span className="text-[13.5px]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const StackPanels = ({
  languagesAndFrameworks,
  toolsAndOthers,
}: IStackPanels) => (
  <>
    <StackCard
      title="Languages & Frameworks"
      items={languagesAndFrameworks}
      chipClass="bg-slate-800"
    />
    <StackCard
      title="Tools & Others"
      items={toolsAndOthers}
      chipClass="bg-stone-800"
    />
  </>
);

export default StackPanels;
