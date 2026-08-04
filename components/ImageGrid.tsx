"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type PostImage = {
  src: string;
  alt: string;
  link?: string;
};

interface ImageGridProps {
  images: PostImage[];
}

export default function ImageGrid({ images }: ImageGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  const openModal = (index: number) => setActiveIndex(index);
  const closeModal = () => setActiveIndex(null);

  const nextImage = () => {
    if (activeIndex !== null) {
      setActiveIndex((activeIndex + 1) % count);
    }
  };

  const prevImage = () => {
    if (activeIndex !== null) {
      setActiveIndex((activeIndex - 1 + count) % count);
    }
  };

  // Keyboard Events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;

      if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "ArrowLeft") {
        prevImage();
      } else if (e.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, count]);

  const renderImage = (img: PostImage, index: number, extraClasses = "") => (
    <button
      key={index}
      onClick={() => openModal(index)}
      className={`w-full h-full focus:outline-none ${extraClasses}`}
    >
      <Image
        src={img.src}
        alt={img.alt}
        width={400}
        height={400}
        className="object-cover w-full h-full"
      />
    </button>
  );

  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setSlide(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <div className="mb-3" onClick={(e)=>e.stopPropagation()}>
      {/* Single image — same treatment at every size */}
      {count === 1 && (
        <div className="rounded-lg overflow-hidden h-[30vh] md:h-[40vh]">
          {renderImage(images[0], 0)}
        </div>
      )}

      {/* Mobile: swipeable carousel, one image per view */}
      {count > 1 && (
        <div className="md:hidden">
          <div
            ref={trackRef}
            onScroll={onTrackScroll}
            className="flex snap-x snap-mandatory overflow-x-auto rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((img, index) => (
              <div key={index} className="w-full shrink-0 snap-center h-[30vh]">
                {renderImage(img, index)}
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-center gap-1.5">
            {images.map((_, index) => (
              <span
                key={index}
                aria-hidden
                className={`size-1.5 rounded-full transition-colors ${
                  index === slide ? "bg-foreground" : "bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Desktop: grid */}
      {count === 2 && (
        <div className="hidden md:grid grid-cols-2 gap-1 rounded-lg overflow-hidden h-[40vh]">
          {images.map((img, index) => renderImage(img, index))}
        </div>
      )}

      {count === 3 && (
        <div className="hidden md:grid grid-cols-2 grid-rows-2 gap-1 rounded-lg overflow-hidden h-[40vh]">
          <div className="col-span-1 row-span-2">
            {renderImage(images[0], 0)}
          </div>
          <div className="">
            {images
              .slice(1, 3)
              .map((img, index) => renderImage(img, index + 1,"h-[50%]"))}
          </div>
        </div>
      )}

      {count >= 4 && (
        <div className="hidden md:grid grid-cols-2 grid-rows-2 gap-1 rounded-lg overflow-hidden h-[40vh]">
          {images.slice(0, 4).map((img, index) => renderImage(img, index))}
        </div>
      )}

      {/* Modal with Arrows */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="relative max-w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              width={800}
              height={800}
              className="rounded-lg object-contain max-w-screen max-h-screen"
            />
            {/* Prev Button */}
            {count > 1 && (
              <>
                {/* <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 focus:outline-none"
                >
                  ←
                </button> */}
                {/* Next Button */}
                {/* <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 focus:outline-none"
                >
                  →
                </button> */}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
