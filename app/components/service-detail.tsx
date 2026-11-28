import type { Service } from "../data/services";

type ServiceDetailProps = {
  service: Service;
  open: boolean;
  onToggle: () => void;
};

const PANEL_ID = "svc-included-panel";

export default function ServiceDetail({
  service,
  open,
  onToggle,
}: ServiceDetailProps) {
  return (
    <article className="svc-detail" aria-live="polite">
      <div className="svc-detail__body">
        <p className="svc-category">{service.category}</p>
        <h3 className="svc-title">{service.title}</h3>
        <p className="svc-desc">{service.description}</p>

        <div className="svc-actions">
          <button
            type="button"
            className="svc-explore"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={PANEL_ID}
          >
            <span>{open ? "Close Details" : "Details"}</span>
            <span
              className={`svc-explore__icon${
                open ? " svc-explore__icon--open" : ""
              }`}
              aria-hidden="true"
            >
              +
            </span>
          </button>
        </div>

        <div
          id={PANEL_ID}
          className={`svc-included${open ? " svc-included--open" : ""}`}
          aria-hidden={!open}
        >
          <div className="svc-included__inner">
            <div className="svc-extra-section">
              <p className="svc-extra-label">What we do</p>
              <p className="svc-extra-text">{service.whatWeDo}</p>
            </div>

            <div className="svc-extra-section">
              <p className="svc-included__label">What&apos;s included</p>
              <ul className="svc-list">
                {service.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="svc-extra-section">
              <p className="svc-extra-label">What you get</p>
              <p className="svc-extra-text">{service.outcome}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
