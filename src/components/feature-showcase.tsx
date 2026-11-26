"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { IpadFrame } from "@/components/ipad-frame";

export type FeatureStep = {
  number: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

type FeatureShowcaseProps = {
  steps: readonly FeatureStep[];
};

export function FeatureShowcase({ steps }: FeatureShowcaseProps) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = steps[active];

  function select(index: number, focus = false) {
    setActive(index);
    if (focus) tabs.current[index]?.focus();
  }

  function selectFromHover(index: number) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setActive(index);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = steps.length - 1;
    let next = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = index === last ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = index === 0 ? last : index - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }

    event.preventDefault();
    select(next, true);
  }

  return (
    <div className="grid items-start gap-[var(--space-xl)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[var(--space-2xl)]">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="How Étudist works"
        className="flex flex-col gap-[var(--space-sm)]"
      >
        {steps.map((step, index) => {
          const selected = index === active;

          return (
            <button
              key={step.number}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={`feature-tab-${step.number}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="feature-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onMouseEnter={() => selectFromHover(index)}
              onFocus={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`border-t border-ink/15 py-[var(--space-md)] pr-2 text-left ${
                selected ? "border-l border-l-ink pl-5" : "border-l border-l-transparent pl-5"
              }`}
            >
              <span className="font-serif text-sm tracking-[0.18em] text-ink">
                {step.number}
              </span>
              <span className="mt-3 block font-serif text-2xl tracking-tight text-ink">
                {step.title}
              </span>
              <span className="measure mt-3 block text-ink">{step.body}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="feature-panel"
        aria-labelledby={`feature-tab-${current.number}`}
        className="lg:sticky lg:top-24"
      >
        <div key={current.image} className="feature-swap">
          <IpadFrame
            src={current.image}
            alt={current.alt}
            sizes="(min-width: 1024px) 540px, 88vw"
          />
        </div>
      </div>
    </div>
  );
}
