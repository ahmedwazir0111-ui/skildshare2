import { useContext } from "react";
import useReveal from "../hooks/useReveal";
import { UiContext } from "../state/UiContext";

export default function About() {
  const ref = useReveal();
  const { t } = useContext(UiContext);

  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="row align-items-center g-4">
          <div ref={ref} className="col-lg-6 reveal-up">
            <h2 className="display-6 fw-bold">{t.about.title}</h2>
            <p className="text-muted mt-3">{t.about.desc}</p>

            <div className="row g-3 mt-3">
              <div className="col-md-4">
                <div className="feature-card">
                  <i className="bi bi-wifi fs-3"></i>
                  <h6 className="mt-2 mb-1 fw-bold">{t.about.cards.fast}</h6>
                  <p className="small text-muted mb-0">{t.about.cards.fastDesc}</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="feature-card">
                  <i className="bi bi-geo-alt fs-3"></i>
                  <h6 className="mt-2 mb-1 fw-bold">{t.about.cards.location}</h6>
                  <p className="small text-muted mb-0">{t.about.cards.locationDesc}</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="feature-card">
                  <i className="bi bi-people fs-3"></i>
                  <h6 className="mt-2 mb-1 fw-bold">{t.about.cards.community}</h6>
                  <p className="small text-muted mb-0">{t.about.cards.communityDesc}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="about-media">
              <img
                className="img-fluid rounded-4 shadow-soft"
                alt="workspace"
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
              />
              <div className="floating-stat shadow-soft">
                <i className="bi bi-people fs-4"></i>
                <div>
                  <div className="fw-bold">200+</div>
                  <div className="small text-muted">{t.about.stat}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
