import { useContext } from "react";
import useReveal from "../hooks/useReveal";
import { offers } from "../data/siteData";
import { UiContext } from "../state/UiContext";

export default function Offers() {
  const ref = useReveal();
  const { t, lang } = useContext(UiContext);

  return (
    <section id="offers" className="section-pad bg-soft">
      <div className="container">
        <div ref={ref} className="text-center mb-4 reveal-up">
          <h2 className="display-6 fw-bold">{t.offers.title}</h2>
          <p className="text-muted">{t.offers.sub}</p>
        </div>

        <div className="row g-4">
          {offers.map((o, i) => (
            <div className="col-md-6 col-lg-4" key={i}>
              <div className="card h-100 p-4 card-lift">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="pill-tag">{o.tag[lang]}</span>
                  <div className={`offer-icon tone-${o.tone}`}>
                    <i className={`bi ${o.icon}`}></i>
                  </div>
                </div>

                <div className="mt-3 d-flex justify-content-between align-items-end">
                  <div>
                    <h5 className="fw-bold mb-1">{o.title[lang]}</h5>
                    <p className="text-muted mb-0">{o.desc[lang]}</p>
                  </div>
                  <div className="fw-bold text-primary">{o.off[lang]}</div>
                </div>

                <div className="mt-4">
                  <button className="btn btn-primary btn-pill w-100">{o.btn[lang]}</button>
                  {o.foot ? (
                    <div className="small text-muted mt-2 d-flex gap-2 align-items-center">
                      <i className="bi bi-clock"></i> {o.foot[lang]}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cta-wide mt-5 p-4 p-md-5 text-center rounded-4 text-white">
          <h3 className="fw-bold mb-2">{t.offers.ctaTitle}</h3>
          <p className="opacity-90 mb-4">{t.offers.ctaSub}</p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <a className="btn btn-warning btn-pill" href="#contact">
              {t.nav.book}
            </a>
            <a className="btn btn-outline-light btn-pill" href="#drinks">
              {t.offers.seeMenu}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
