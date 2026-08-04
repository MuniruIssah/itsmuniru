import { IStack } from "@/data";
import React, { PropsWithChildren } from "react";
import MobileDock from "./MobileDock";
import SideProjects from "./SideProjects";
import StackPanels from "./StackPanels";

interface IPageLayout extends PropsWithChildren {
  languagesAndFrameworks: IStack[];
  toolsAndOthers: IStack[];
}
const PageLayout = (props: IPageLayout) => {
  const { languagesAndFrameworks, toolsAndOthers, children } = props;
  return (
    <div className="container xl:max-w-7xl mx-auto flex gap-x-8 h-[100dvh] overflow-hidden">
      <div className="w-full flex-1 hidden lg:flex flex-col gap-8 pt-10 pb-10 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <SideProjects />
      </div>

      {children}

      <div className="w-full flex-1 hidden lg:flex flex-col gap-8 pt-10 pb-10 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <StackPanels
          languagesAndFrameworks={languagesAndFrameworks}
          toolsAndOthers={toolsAndOthers}
        />
      </div>

      <MobileDock
        toolsPanel={
          <StackPanels
            languagesAndFrameworks={languagesAndFrameworks}
            toolsAndOthers={toolsAndOthers}
          />
        }
        sideProjectsPanel={<SideProjects bare />}
      />
    </div>
  );
};

export default PageLayout;
