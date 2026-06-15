function Hero() {
  return (
    <section id="inicio" className="hero">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-7">

            <h1 className="display-4 fw-bold">
              Soporte Técnico y Soluciones Tecnológicas
            </h1>

            <p className="lead mt-4">
              Ayudamos a hogares, negocios y empresas con
              mantenimiento de computadores, soporte remoto,
              cámaras de seguridad, instalación de programas
              y soluciones tecnológicas.
            </p>

            <p className="fs-5 fw-semibold text-warning">
              Tu tranquilidad tecnológica, nuestra prioridad.
            </p>

            <div className="mt-4">

              <a
                href="https://wa.me/573058163276"
                className="btn btn-warning btn-lg me-3"
                target="_blank"
                rel="noreferrer"
              >
                Solicitar Soporte
              </a>

              <a
                href="#contacto"
                className="btn btn-outline-light btn-lg"
              >
                Contáctanos
              </a>

            </div>

            <div className="mt-5">

              <span className="badge bg-success me-2">
                Atención 24/7
              </span>

              <span className="badge bg-primary me-2">
                Servicio a Domicilio
              </span>

              <span className="badge bg-warning text-dark">
                Soporte Remoto
              </span>

            </div>

          </div>

          <div className="col-lg-5">

            <div className="card border-0 shadow-lg p-4">

              <h3 className="text-center text-primary">
                ¿Por qué elegirnos?
              </h3>

              <hr />

              <p>✅ Atención 24/7</p>
              <p>✅ Diagnóstico inicial</p>
              <p>✅ Soporte remoto inmediato</p>
              <p>✅ Servicio a domicilio</p>
              <p>✅ Personal capacitado</p>
              <p>✅ Soluciones para hogares y empresas</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;