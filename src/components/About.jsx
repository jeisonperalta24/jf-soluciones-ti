function About() {
  return (
    <section id="nosotros" className="py-5 bg-light">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">

            <h2>¿Quiénes Somos?</h2>

            <p>
              En JF Soluciones TI brindamos
              soluciones tecnológicas para hogares,
              negocios y empresas.

              Nos especializamos en soporte técnico,
              mantenimiento de computadores,
              servidores, cámaras de seguridad,
              desarrollo web y soporte remoto.
            </p>

          </div>

          <div className="col-lg-6">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              className="img-fluid rounded shadow"
              alt="Tecnología"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;