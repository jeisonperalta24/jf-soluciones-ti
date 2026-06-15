function Clients() {

  const clientes = [
    {
      nombre: "Catering Place SAS",
      descripcion: "Soporte técnico, infraestructura tecnológica y sistemas de cámaras de seguridad.",
      web: "https://cateringplace.com.co/"
    },
    {
      nombre: "Anhelos Wedding Planner",
      descripcion: "Soporte y presencia digital.",
      web: "https://anheloswedding.com.co/"
    },
    {
      nombre: "Colegio Campestre Mayor de Inglaterra",
      descripcion: "Soporte tecnológico, mantenimiento de equipos y sistemas de videovigilancia.",
      web: "https://www.mayordeinglaterra.edu.co/"
    },
    {
      nombre: "MR Clean Services",
      descripcion: "Soporte técnico y soluciones TI.",
      web: "https://cleanservice.com.co/"
    }
  ];

  return (
    <section id="clientes" className="py-5 bg-light">

      <div className="container">

        <h2 className="text-center mb-3">
          Empresas que confían en nosotros
        </h2>

        <p className="text-center text-muted mb-5">
          Hemos apoyado diferentes organizaciones con servicios tecnológicos,
          soporte técnico y soluciones digitales.
        </p>

        <div className="row">

          {clientes.map((cliente, index) => (

            <div
              key={index}
              className="col-lg-3 col-md-6 mb-4"
            >

              <div className="card h-100 border-0 shadow client-card">

                <div className="card-body text-center">

                  <h5 className="fw-bold">
                    {cliente.nombre}
                  </h5>

                  <p className="text-muted">
                    {cliente.descripcion}
                  </p>

                  <a
                    href={cliente.web}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-primary"
                  >
                    Visitar sitio
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Clients;