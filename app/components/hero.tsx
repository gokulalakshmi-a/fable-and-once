import type { CSSProperties } from "react";
import Image from "next/image";
import ButtonLink from "./ui/button-link";
import { SITE } from "../data/site";
import { AVATARS, HERO_PHOTO, ORBIT_CARDS, SIDE_NOTES } from "../data/hero";

type OrbitVars = CSSProperties & Record<`--${string}`, string | number>;

function orbitVars(i: number, total: number): OrbitVars {
  const phi = (2 * Math.PI * i) / total;

  return {
    "--i": i,
    "--n": total,
    "--sx": (-Math.cos(phi)).toFixed(3),
    "--sz": Math.sin(phi).toFixed(3),
  };
}

function SideNote({
  side,
  title,
  text,
}: {
  side: "left" | "right";
  title: string;
  text: string;
}) {
  return (
    <aside className={`fo-side fo-side-${side}`} aria-hidden="true">
      <strong>{title}</strong>
      <span>{text}</span>
    </aside>
  );
}

function TrustBadge() {
  return (
    <div className="fo-trust">
      <div className="fo-avatars">
        {AVATARS.map((src) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={36}
            height={36}
            sizes="36px"
          />
        ))}
      </div>

      <p>
        Trusted by 120+ brands
        <br />
        worldwide.
      </p>
    </div>
  );
}

function OrbitScene() {
  const total = ORBIT_CARDS.length;

  return (
    <div
      className="orbit-scene"
      role="img"
      aria-label="Design cards orbiting around a portrait"
    >
      <div className="orbit-stage">
        <div className="orbit-photo">
          <Image
            src={HERO_PHOTO}
            alt="Portrait of a woman, the face of FABLE &amp; ONCE"
            width={800}
            height={1000}
            priority
            sizes="(max-width: 768px) 80vw, 45vw"
          />
        </div>

        <div className="orbit-center">
          {ORBIT_CARDS.map((card, i) => (
            <div
              className="orbit-x"
              key={card.title}
              style={orbitVars(i, total)}
            >
              <div className="orbit-z">
                <article className="orbit-card">
                  <div className="orbit-card-face">
                    <Image
                      src={card.src}
                      alt=""
                      width={480}
                      height={640}
                      sizes="(max-width: 768px) 35vw, 240px"
                    />

                    <div className="orbit-card-label">
                      <span>{card.tag}</span>
                      <strong>{card.title}</strong>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="fo-hero">
      <p className="fo-eyebrow">{SITE.name} STUDIO</p>

      <h1 className="fo-headline">
        <span>Stories worth</span>
        <em>coming back to.</em>
      </h1>

      <p className="fo-sub">
        {SITE.name} Studio designs brands, campaigns and digital experiences
        that people remember, one idea at a time.
      </p>

      <div className="fo-cta-row">
        <ButtonLink href="#work" trailing="→">
          View our work
        </ButtonLink>
        <ButtonLink href="#services" variant="light">
          Our services
        </ButtonLink>
      </div>

      <SideNote side="left" {...SIDE_NOTES.left} />
      <SideNote side="right" {...SIDE_NOTES.right} />

      <TrustBadge />

      <p className="fo-tagline">
        Less noise.
        <br />
        More story.
      </p>

      <OrbitScene />
    </section>
  );
}
