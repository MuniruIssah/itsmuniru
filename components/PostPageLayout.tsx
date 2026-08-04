import { currentStack } from "@/data";
import React, { PropsWithChildren } from "react";
import MobileDock from "./MobileDock";
import Quote from "./Quote";
import SideProjects from "./SideProjects";
import StackPanels from "./StackPanels";

interface IPostPageLayout extends PropsWithChildren {}

const PostPageLayout = (props: IPostPageLayout) => {
  const { children } = props;
  const languagesAndFrameworks = currentStack[0].items;
  const toolsAndOthers = currentStack[1].items;

  return (
    <div className="container xl:max-w-7xl  mx-auto flex gap-x-8 max-h-[100vh]">
      <div className="w-full flex-1 hidden lg:flex flex-col gap-8 pt-10">
        <SideProjects />
      </div>

      {children}

      <div className="w-full flex-1 hidden lg:flex flex-col gap-8 pt-10">
        <Quote />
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

export default PostPageLayout;
