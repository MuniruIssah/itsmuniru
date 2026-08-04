"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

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
  const modalTrackRef = useRef<HTMLDivElement>(null);
  // Index the modal still has to scroll to before its own scroll position is trustworthy.
  const pendingScrollRef = useRef<number | null>(null);
  const count = images.length;
  const isOpen = activeIndex !== null;

  const openModal = (index: number) => {
    pendingScrollRef.current = index;
    setActiveIndex(index);
  };
  const closeModal = () => setActiveIndex(null);

  // Drive the modal by scrolling its track, so buttons and swipes share one source of truth.
  const goTo = (index: number) => {
    const target = (index + count) % count;
    const track = modalTrackRef.current;
    if (!track) {
      setActiveIndex(target);
      return;
    }
    // Wrapping past the ends would smooth-scroll the whole track — jump instead.
    const wrapped = activeIndex !== null && Math.abs(target - activeIndex) > 1;
    track.scrollTo({
      left: target * track.clientWidth,
      behavior: wrapped ? "auto" : "smooth",
    });
  };

  const nextImage = () => {
    if (activeIndex !== null) goTo(activeIndex + 1);
  };

  const prevImage = () => {
    if (activeIndex !== null) goTo(activeIndex - 1);
  };

  const onModalScroll = () => {
    const track = modalTrackRef.current;
    if (!track || pendingScrollRef.current !== null) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  // Jump the freshly-mounted track to the image that was tapped.
  useEffect(() => {
    if (!isOpen) return;
    const track = modalTrackRef.current;
    if (!track || pendingScrollRef.current === null) return;
    track.scrollLeft = pendingScrollRef.current * track.clientWidth;
    pendingScrollRef.current = null;
  }, [isOpen]);

  // Don't let the page scroll behind the modal.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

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
      className={`block w-full h-full focus:outline-none ${extraClasses}`}
    >
      <Image
        src={img.src}
        alt={img.alt}
        width={400}
        height={400}
        className="block object-cover w-full h-full"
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

      {/* Modal: swipeable carousel with arrow controls */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${activeIndex + 1} of ${count}`}
          className="fixed inset-0 bg-black/90 z-60"
        >
          {/* Swipe track — one image per view, snapped */}
          <div
            ref={modalTrackRef}
            onScroll={onModalScroll}
            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((img, index) => (
              <div
                key={index}
                className="flex w-full h-full shrink-0 snap-center items-center justify-center p-4"
                onClick={closeModal}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={1600}
                  height={1600}
                  className="rounded-lg object-contain max-w-full max-h-full w-auto h-auto"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            ))}
          </div>

          <button
            onClick={closeModal}
            aria-label="Close"
            className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 focus:outline-none"
          >
            <X size={20} />
          </button>

          {count > 1 && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 focus:outline-none"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 focus:outline-none"
              >
                <ChevronRight size={24} />
              </button>

              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    aria-label={`Go to image ${index + 1}`}
                    className={`size-1.5 rounded-full transition-colors ${
                      index === activeIndex ? "bg-white" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
