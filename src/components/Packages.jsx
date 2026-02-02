import { useContext, useMemo } from "react";
import useReveal from "../hooks/useReveal";
import { packages } from "../data/siteData";
import { UiContext } from "../state/UiContext";

export default function Packages() {
  const ref = useReveal();
  const { t, lang } = useContext(UiContext);

  const shared = useMemo(() => packages.filter((p) => p.category === "shared"), []);
  const privates = useMemo(() => packages.filter((p) => p.category === "private"), []);

  const Card = (p) => (
    <div className={`card h-100 p-4 card-lift ${p.featured ? "card-featured" : ""}`}>
      {p.badge?.[lang] ? <div className="mini-badge">{p.badge[lang]}</div> : null}

      <div className="text-center">
        <div className="pkg-icon mx-auto mb-3"></div>
        <h5 className="fw-bold">{p.title[lang]}</h5>
        <div className="display-6 fw-bold mt-2">
          {p.price} <span className="fs-6 text-muted">{p.unit[lang]}</span>
        </div>
      </div>

      <ul className="list-unstyled mt-3 mb-4">
        {p.perks[lang].map((x, idx) => (
          <li className="d-flex gap-2 align-items-start mb-2" key={idx}>
            <i className="bi bi-check2-circle text-success"></i>
            <span>{x}</span>
          </li>
        ))}
      </ul>

      <button
        className={`btn w-100 btn-pill ${p.featured ? "btn-warning" : "btn-primary"}`}
        data-bs-toggle="modal"
        data-bs-target="#bookModal"
      >
        {p.cta[lang]}
      </button>
    </div>
  );

  return (
    <section id="packages" className="section-pad">
      <div className="container">
        <div ref={ref} className="text-center mb-4 reveal-up">
          <h2 className="display-6 fw-bold">{t.packages.title}</h2>
          <p className="text-muted">{t.packages.sub}</p>
        </div>

        {/* Private */}
        <div className="text-center mt-5 mb-3">
          <h3 className="fw-bold">{lang === "ar" ? "الباقات البرايفت" : "Private Packages"}</h3>
          <p className="text-muted">{lang === "ar" ? "اختار حسب المدة" : "Choose by duration"}</p>
        </div>

        <div className="row g-4">
          {privates.map((p, i) => (
            <div className="col-md-6 col-lg-3" key={"pr-" + i}>
              {Card(p)}
            </div>
          ))}
        </div>

        {/* Shared */}
        <div className="text-center mt-5 mb-3">
          <h3 className="fw-bold">{lang === "ar" ? "باقات الشير اريا" : "Shared Area Packages"}</h3>
          <p className="text-muted">{lang === "ar" ? "اختار حسب المدة" : "Choose by duration"}</p>
        </div>

        <div className="row g-4">
          {shared.map((p, i) => (
            <div className="col-md-6 col-lg-3" key={"sh-" + i}>
              {Card(p)}
            </div>
          ))}
        </div>

        {/* Booking Modal */}
        <div className="modal fade" id="bookModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{t.packages.modalTitle}</h5>
                <button className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <p className="text-muted mb-3">{t.packages.modalSub}</p>
                <form className="row g-3">
                  <div className="col-12">
                    <label className="form-label">{t.packages.name}</label>
                    <input className="form-control" placeholder={t.packages.name} />
                  </div>
                  <div className="col-12">
                    <label className="form-label">{t.packages.phone}</label>
                    <input className="form-control" placeholder="+20 ..." />
                  </div>
                  <div className="col-12">
                    <label className="form-label">{t.packages.notes}</label>
                    <textarea className="form-control" rows="3" placeholder="..."></textarea>
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button type="button" className="btn btn-primary btn-pill flex-fill" data-bs-dismiss="modal">
                      {t.packages.submit}
                    </button>
                    <a className="btn btn-soft btn-pill" href="#contact" data-bs-dismiss="modal">
                      {t.packages.contact}
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
