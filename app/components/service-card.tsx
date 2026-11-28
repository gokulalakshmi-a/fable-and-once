"use client";

import { useState } from "react";
import Image from "next/image";
import type { Service } from "../data/services";
import type { CarouselPosition } from "../hooks/use-carousel";

type ServiceCardProps = {
  service: Service;
  position: CarouselPosition;
  onSelect: () => void;
};

export default function ServiceCard({
  service,
  position,
  onSelect,
}: ServiceCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      type="button"
      className={`svc-card svc-card--${position}`}
      onClick={onSelect}
      aria-label={`View ${service.title}`}
      aria-current={position === "active" ? "true" : undefined}
      tabIndex={position === "far" ? -1 : 0}
    >
      {imageFailed ? (
        <span className="svc-card__fallback">{service.title}</span>
      ) : (
        <Image
          className="svc-card__img"
          src={service.image}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 190px, 290px"
          draggable={false}
          onError={() => setImageFailed(true)}
        />
      )}

      <span className="svc-card__veil" aria-hidden="true" />
      <span className="svc-card__tag" aria-hidden="true">
        {service.number}
      </span>
    </button>
  );
}
