import { sideProjects } from "@/data";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";

/** `bare` drops the card chrome and heading — for contexts that supply their own. */
const SideProjects = ({ bare = false }: { bare?: boolean }) => {
  return (
    <section className={bare ? "" : "border rounded-xl py-4"}>
      {!bare && (
        <h2 className="px-4 pb-1 text-xl font-bold">Side Projects</h2>
      )}

      <ul>
        {sideProjects.map((item) => {
          const Wrapper = item.link ? "a" : "div";

          return (
            <li key={item.name}>
              <Wrapper
                {...(item.link
                  ? {
                      href: item.link,
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {})}
                className={`group flex gap-3 px-4 py-3 outline-none focus-visible:bg-foreground/5 ${
                  item.link
                    ? "transition-colors duration-200 hover:bg-foreground/5 motion-reduce:transition-none"
                    : ""
                }`}
              >
                {item.logo && (
                  // Fixed box, fixed inset — the source marks differ in aspect
                  // ratio and some carry their own background, so the image is
                  // sized inside the box rather than filling it.
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/5">
                    <Image
                      src={item.logo}
                      alt=""
                      width={80}
                      height={80}
                      className="size-7 object-contain"
                    />
                  </span>
                )}

                <div className="min-w-0">
                  <p className="text-[13px] text-muted-foreground">
                    {item.kind}
                    {item.period ? ` · ${item.period}` : ""}
                  </p>
                  <p className="flex items-center gap-1 font-bold leading-snug">
                    {item.name}
                    {item.link && (
                      <ArrowUpRight
                        size={14}
                        className="text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                      />
                    )}
                  </p>
                  <p className="text-[13px] leading-snug text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Wrapper>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SideProjects;
