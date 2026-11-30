"use client";

import Image from "next/image";
import { EvidenceCardType } from "@/lib/types";

interface EvidenceCardProps {
  item: EvidenceCardType;
}

const EvidenceCard: React.FC<EvidenceCardProps> = ({ item }) => {
  const xml: React.ReactNode = (
    <article
      data-category={item.category}
      data-caption={item.caption}
      className="gallery-card group bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
    >
      <div className="relative w-full aspect-[4/3] bg-surface-container overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-label-sm font-semibold ${item.category === "reason" ? "bg-primary" : item.category === "steps" ? "bg-secondary" : "bg-tertiary-container"} text-on-primary shadow-sm`}
        >
          {item.badgeLabel}
        </span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
          <span className="text-xs text-white flex items-center gap-1 font-label-sm">
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              zoom_in
            </span>
            Inspect Field Frame
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-on-surface-variant font-label-sm mb-2">
            <span className="font-semibold text-primary">{item.topic}</span>
            <span>{item.subtopic}</span>
          </div>

          <h4 className="font-headline-sm text-[16px] leading-snug font-serif text-on-surface line-clamp-2">
            {item.title}
          </h4>
        </div>

        <div className="mt-4 pt-3 flex items-center justify-between text-xs text-on-surface-variant">
          <span className="inline-flex items-center gap-1">
            <span
              className="material-symbols-outlined text-[14px]!"
              aria-hidden="true"
            >
              {item.locationIcon}
            </span>
            {item.locationLabel}
          </span>
          <span className="font-mono text-outline">{item.code}</span>
        </div>
      </div>
    </article>
  );
  return xml;
};

export default EvidenceCard;
