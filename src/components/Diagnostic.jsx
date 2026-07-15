function Diagnostic() {
  return (
    <section
      className="py-5"
      style={{
        background: "#f8f9fa",
      }}
    >
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-8">

            <span
              className="fw-bold"
              style={{ color: "#ff7a00" }}
            >
              SOPORTE TÉCNICO
            </span>

            <h2
              className="fw-bold mt-2"
              style={{ color: "#0B3D91" }}
            >
              ¿Necesitas ayuda con tus equipos?
            </h2>

            <p className="lead text-muted mt-3">
              Brindamos soporte técnico para computadores,
              servidores, redes y cámaras de seguridad,
              tanto para hogares como para empresas.
            </p>

            <div className="row mt-4">

              <div className="col-md-6 mb-3">
                ✅ Diagnóstico inicial
              </div>

              <div className="col-md-6 mb-3">
                ✅ Soporte remoto
              </div>

              <div className="col-md-6 mb-3">
                ✅ Servicio a domicilio
              </div>

              <div className="col-md-6 mb-3">
                ✅ Cotización sin compromiso
              </div>

            </div>

          </div>

          <div className="col-lg-4 text-center mt-4 mt-lg-0">

            <div
              className="shadow rounded-4 p-4 bg-white"
            >

              <h4
                className="fw-bold"
                style={{ color: "#0B3D91" }}
              >
                ¿Listo para comenzar?
              </h4>

              <p className="text-muted">
                Escríbenos y recibe asesoría personalizada.
              </p>

              <a
                href="https://wa.me/573117317968?text=Hola,%20quiero%20solicitar%20información%20sobre%20sus%20servicios."
                target="_blank"
                rel="noreferrer"
                className="btn btn-warning btn-lg w-100 fw-bold"
              >
                Solicitar Soporte
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Diagnostic;