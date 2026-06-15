function About() {
  return (
    <section id="nosotros" className="py-5">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4 mb-lg-0">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              className="img-fluid rounded shadow"
              alt="Tecnología"
            />

          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold mb-4">
              ¿Quiénes Somos?
            </h2>

            <p className="lead">
              En JF Soluciones TI ayudamos a personas,
              hogares, negocios y empresas a resolver
              sus necesidades tecnológicas de forma rápida,
              segura y profesional.
            </p>

            <p>
              Ofrecemos soporte técnico, mantenimiento de computadores,
              instalación de programas, cámaras de seguridad,
              servidores, soporte remoto y soluciones digitales
              adaptadas a cada cliente.
            </p>

            <p>
              Nuestro objetivo es brindar tranquilidad tecnológica,
              garantizando que cada equipo y sistema funcione de manera eficiente.
            </p>

            <div className="mt-4">

              <span className="badge bg-primary me-2">
                Soporte Técnico
              </span>

              <span className="badge bg-warning text-dark me-2">
                Cámaras CCTV
              </span>

              <span className="badge bg-success me-2">
                Soporte Remoto
              </span>

              <span className="badge bg-dark">
                Desarrollo Web
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;