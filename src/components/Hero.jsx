import { useContext } from "react";
import useReveal from "../hooks/useReveal";
import { UiContext } from "../state/UiContext";

export default function Hero() {
  const ref = useReveal();
  const { t } = useContext(UiContext);

  return (
    <header id="home" className="hero-section">
      <div className="hero-overlay"></div>

      <div className="container position-relative">
        <div ref={ref} className="reveal-up text-center text-white py-5">
          <h1 className="display-4 fw-bold mb-2">{t.hero.title}</h1>
          <p className="lead opacity-90 mb-2">{t.hero.subtitle}</p>
          <p className="opacity-90 mb-4">{t.hero.desc}</p>

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a className="btn btn-warning btn-lg btn-pill shadow-soft" href="#packages">
              {t.hero.bookNow}
            </a>
            <a className="btn btn-outline-light btn-lg btn-pill" href="#contact">
              {t.hero.whatsapp}
            </a>
          </div>

          <div className="mouse-hint mt-5">
            <span className="mouse"></span>
          </div>
        </div>
      </div>
    </header>
  );
}
