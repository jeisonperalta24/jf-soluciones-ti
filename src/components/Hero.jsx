import heroImage from "../assets/images/hero-tech.jpg";

function Hero() {
  return (
    <section id="inicio" className="hero">

      <div className="container">

        <div className="row align-items-center">

          {/* Texto */}

          <div className="col-lg-6">

            <span className="text-warning fw-bold">
              JF SOLUCIONES TI
            </span>

            <h1 className="display-3 fw-bold mt-3">
              Soluciones Tecnológicas para Hogares y Empresas
            </h1>

            <p className="lead mt-4">

              Brindamos soporte técnico especializado,
              mantenimiento de computadores,
              instalación de cámaras de seguridad,
              redes, servidores y desarrollo web
              con atención rápida y profesional.

            </p>

            <div className="mt-4">

              <a
                href="https://wa.me/573117317968"
                target="_blank"
                rel="noreferrer"
                className="btn btn-warning btn-lg me-3"
              >
                Solicitar Soporte
              </a>

              <a
                href="#servicios"
                className="btn btn-outline-light btn-lg"
              >
                Ver Servicios
              </a>

            </div>

            <div className="mt-5">

              <p>✔ Atención personalizada</p>

              <p>✔ Soporte remoto y presencial</p>

              <p>✔ Hogares, negocios y empresas</p>

            </div>

          </div>

          {/* Imagen */}

          <div className="col-lg-6 text-center">

            <img
              src={heroImage}
              alt="JF Soluciones TI"
              className="img-fluid rounded-4 shadow-lg"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;