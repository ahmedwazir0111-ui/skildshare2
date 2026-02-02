import { useContext } from "react";
import useReveal from "../hooks/useReveal";
import { services } from "../data/siteData";
import { UiContext } from "../state/UiContext";

export default function Services() {
  const ref = useReveal();
  const { t, lang } = useContext(UiContext);

  return (
    <section id="services" className="section-pad bg-soft">
      <div className="container">
        <div ref={ref} className="text-center mb-4 reveal-up">
          <h2 className="display-6 fw-bold">{t.services.title}</h2>
          <p className="text-muted">{t.services.sub}</p>
        </div>

        <div className="row g-4">
          {services.map((s, i) => (
            <div className="col-sm-6 col-lg-4" key={i}>
              <div className="card card-lift h-100 p-4">
                <div className="icon-pill">
                  <i className={`bi ${s.icon}`}></i>
                </div>
                <h5 className="mt-3 fw-bold">{s.title[lang]}</h5>
                <p className="text-muted mb-0">{s.desc[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
