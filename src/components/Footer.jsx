import { useContext } from "react";
import { UiContext } from "../state/UiContext";

export default function Footer() {
  const { t } = useContext(UiContext);

  return (
    <footer className="py-4 bg-white border-top">
      <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
        <div className="text-muted small">
          © {new Date().getFullYear()} SkildShare. {t.footer.rights}
        </div>
        
      </div>
    </footer>
  );
}
