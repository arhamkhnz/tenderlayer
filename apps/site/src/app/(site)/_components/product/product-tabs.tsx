"use client";

import { type ReactNode, useState } from "react";

import { cn } from "cn";

type ProductArea = {
  name: string;
  headline: string;
  description: string;
  preview: ReactNode;
};

export default function ProductTabs({ areas }: { areas: ProductArea[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-3 lg:gap-12">
      <div className="flex flex-col justify-between gap-8">
        <div role="group" aria-label="Product areas" className="flex flex-col items-start">
          {areas.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="min-h-11 cursor-pointer text-left text-2xl tracking-tight text-neutral-500 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 aria-pressed:text-foreground xl:text-3xl"
            >
              {name}
            </button>
          ))}
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid max-w-md text-xl leading-snug tracking-tight xl:text-[1.375rem]"
        >
          {areas.map(({ name, headline, description }, index) => (
            <div key={name} className={cn("col-start-1 row-start-1 lg:self-end", selected !== index && "invisible")}>
              <h3 className="text-balance">{headline}</h3>
              <p className="mt-2 text-pretty text-neutral-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 overflow-hidden rounded-sm bg-neutral-800 lg:col-span-2">
        {areas.map(({ name, preview }, index) => (
          <div
            key={name}
            role="img"
            aria-label={`${name} desktop preview with sample data`}
            inert={selected !== index}
            className={cn(
              "relative isolate col-start-1 row-start-1 grid min-w-0 place-items-center px-3 py-10 motion-safe:transition-opacity motion-safe:duration-300 sm:px-[6%] sm:py-16 xl:min-h-144",
              selected !== index && "pointer-events-none opacity-0",
            )}
          >
            {preview}
          </div>
        ))}
      </div>
    </div>
  );
}
