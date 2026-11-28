"use client";

import { useState } from "react";
import ServiceCard from "./service-card";
import ServiceDetail from "./service-detail";
import Chevron from "./ui/chevron";
import { SERVICES } from "../data/services";
import { getCarouselPosition, useCarousel } from "../hooks/use-carousel";

const TOTAL = SERVICES.length;

export default function Services() {
  const [open, setOpen] = useState(false);

  const { active, goTo, next, prev, selectItem, stageProps } = useCarousel({
    total: TOTAL,
    onChange: () => setOpen(false),
  });

  const current = SERVICES[active];

  return (
    <section
      id="services"
      className="svc-section"
      aria-labelledby="services-heading"
    >
      <div className="svc-inner">
        <header className="svc-header">
          <p className="svc-eyebrow">What we do</p>
          <h2 id="services-heading" className="svc-heading">
            Thoughtful work, <em>made with purpose.</em>
          </h2>
          <p className="svc-intro">
            From building your brand identity to creating digital experiences,
            we bring ideas to life through design and storytelling.
          </p>
        </header>

        <div
          className="svc-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label="Our services"
          {...stageProps}
        >
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              position={getCarouselPosition(index, active, TOTAL)}
              onSelect={() => selectItem(index)}
            />
          ))}
        </div>

        <ServiceDetail
          key={current.id}
          service={current}
          open={open}
          onToggle={() => setOpen((prev) => !prev)}
        />

        <div className="svc-controls">
          <button
            type="button"
            className="svc-arrow"
            onClick={prev}
            aria-label="Previous service"
          >
            <Chevron direction="left" />
          </button>

          <div className="svc-dots" role="group" aria-label="Choose a service">
            {SERVICES.map((service, index) => (
              <button
                key={service.id}
                type="button"
                className={`svc-dot${index === active ? " svc-dot--active" : ""}`}
                onClick={() => goTo(index)}
                aria-label={`Go to ${service.title}`}
                aria-current={index === active ? "true" : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            className="svc-arrow"
            onClick={next}
            aria-label="Next service"
          >
            <Chevron direction="right" />
          </button>
        </div>

        <p className="svc-counter" aria-live="polite">
          {current.number} / {String(TOTAL).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
