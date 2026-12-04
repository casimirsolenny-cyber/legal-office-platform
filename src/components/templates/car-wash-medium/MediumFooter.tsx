
export default function MediumFooter() {
  return (
    <footer className="medium-footer">
      <div className="medium-footer-accent medium-footer-accent-left" />

      <div className="medium-footer-content">
        {/* BRAND */}
        <div className="medium-footer-brand">
          <div className="medium-footer-logo">
            <span className="medium-footer-slash">/</span>
            <div>
              <strong>AQUA</strong>
              <small>CAR CARE STUDIO</small>
            </div>
          </div>
        </div>

        {/* CONTACT */}
        <div className="medium-footer-column">
          <h3>CONTÁCTANOS</h3>

          <a href="https://wa.me/18295550173">
            <span>◉</span> +1 (829) 555-0173
          </a>

          <a href="mailto:hola@aquaccare.com">
            <span>✉</span> hola@aquaccare.com
          </a>

          <p>
            <span>⌖</span> Av. Principal #123, Santo Domingo
          </p>
        </div>

        {/* HOURS */}
        <div className="medium-footer-column">
          <h3>HORARIO</h3>

          <div className="medium-footer-hours">
            <span>◷</span>
            <p>
              Lun – Sáb
              <br />
              8:00 a. m. – 6:00 p. m.
            </p>
          </div>
        </div>

        {/* SOCIAL */}
        <div className="medium-footer-column medium-footer-social">
          <h3>SÍGUENOS</h3>

          <div className="medium-footer-social-links">
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="TikTok">♪</a>
          </div>
        </div>
      </div>

      <div className="medium-footer-accent medium-footer-accent-right" />
    </footer>
  );
}
