function Footer() {
  return (
    <footer
      style={{
        background: "#0B3D91",
        color: "#fff",
      }}
      className="pt-5 pb-3"
    >
      <div className="container">

        <div className="row">

          {/* Empresa */}

          <div className="col-lg-4 mb-4">

            <h3 className="fw-bold">
              JF Soluciones TI
            </h3>

            <p className="mt-3">
              Brindamos soluciones tecnológicas para hogares,
              negocios y empresas, ofreciendo soporte técnico,
              mantenimiento, CCTV, redes y desarrollo web.
            </p>

          </div>

          {/* Servicios */}

          <div className="col-lg-3 mb-4">

            <h5 className="fw-bold">
              Servicios
            </h5>

            <ul className="list-unstyled mt-3">

              <li>Soporte Técnico</li>

              <li>Mantenimiento de Computadores</li>

              <li>Redes y Servidores</li>

              <li>Cámaras de Seguridad</li>

              <li>Desarrollo Web</li>

            </ul>

          </div>

          {/* Contacto */}

          <div className="col-lg-3 mb-4">

            <h5 className="fw-bold">
              Contacto
            </h5>

            <ul className="list-unstyled mt-3">

              <li>📍 Bogotá D.C.</li>

              <li>📱 311 731 7968</li>

              <li>✉ info@jfsolucionesti.co</li>

              <li>🌐 jfsolucionesti.co</li>

            </ul>

          </div>

          {/* WhatsApp */}

          <div className="col-lg-2 mb-4">

            <h5 className="fw-bold">
              Atención
            </h5>

            <a
              href="https://wa.me/573117317968"
              target="_blank"
              rel="noreferrer"
              className="btn btn-warning mt-3"
            >
              WhatsApp
            </a>

          </div>

        </div>

        <hr
          style={{
            borderColor: "rgba(255,255,255,.2)",
          }}
        />

        <div className="text-center">

          © {new Date().getFullYear()} JF Soluciones TI | Todos los derechos reservados.

        </div>

      </div>
    </footer>
  );
}

export default Footer;