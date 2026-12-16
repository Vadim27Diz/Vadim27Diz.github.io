import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { screens } from "./screens";
import styles from "./PhoneFrame.module.css";

export default function PhoneFrame() {
  const { screenId = "onboarding-1" } = useParams<{ screenId: string }>();
  const navigate = useNavigate();
  const [toast, setToast] = useState<string | null>(null);

  const data = screens[screenId];

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 1400);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.exitBar}>
        <Link className={styles.exitLink} to="/">
          ← вернуться в портфолио
        </Link>
      </div>

      <div className={styles.device}>
        <div className={styles.screen}>
          {data ? (
            <>
              <img className={styles.screenImg} src={data.image} alt={data.title} loading="eager" />
              {data.hotspots.map((hotspot, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={hotspot.label}
                  data-cursor="hover"
                  className={styles.hotspot}
                  style={{
                    left: `${hotspot.x}%`,
                    top: `${hotspot.y}%`,
                    width: `${hotspot.w}%`,
                    height: `${hotspot.h}%`,
                  }}
                  onClick={() => {
                    switch (hotspot.to.kind) {
                      case "screen":
                        navigate(`/prototype/plati-chastyami/${hotspot.to.id}`);
                        break;
                      case "back":
                        navigate(-1);
                        break;
                      case "external":
                        showToast("Переход на сайт магазина →");
                        break;
                      case "noop":
                        break;
                    }
                  }}
                />
              ))}
            </>
          ) : (
            <div className={styles.comingSoon}>
              <p className={styles.comingSoonTitle}>Экран «{screenId}» ещё в работе</p>
              <button type="button" className={styles.comingSoonBack} onClick={() => navigate(-1)}>
                ← назад
              </button>
            </div>
          )}
        </div>
      </div>

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );
}
