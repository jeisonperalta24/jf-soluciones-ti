import catering from "../assets/images/clientes/catering.png";
import mayor from "../assets/images/clientes/mayor.png";
import anhelos from "../assets/images/clientes/anhelos.png";
import mrclean from "../assets/images/clientes/mrclean.png";

function Clients() {

  const clientes = [

    {
      logo: catering,
      nombre: "Catering Place SAS",
      trabajo:
        "Sistema completo de cámaras de seguridad, instalación y configuración CCTV."
    },

    {
      logo: mayor,
      nombre: "Colegio Campestre Mayor de Inglaterra",
      trabajo:
        "Instalación de cámaras de seguridad y soporte tecnológico."
    },

    {
      logo: anhelos,
      nombre: "Anhelos Wedding Planner",
      trabajo:
        "Soporte técnico y mantenimiento de equipos."
    },

    {
      logo: mrclean,
      nombre: "MR Clean Services",
      trabajo:
        "Soporte técnico y soluciones tecnológicas."
    }

  ];

  return (

    <section id="clientes" className="py-5">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-warning fw-bold">
            NUESTROS CLIENTES
          </span>

          <h2 className="fw-bold mt-2">
            Empresas que han confiado en JF Soluciones TI
          </h2>

          <p className="text-muted">
            Nuestro compromiso con la calidad nos ha permitido apoyar a diferentes organizaciones en sus proyectos tecnológicos.
          </p>

        </div>

        <div className="row g-4">

          {clientes.map((cliente, index) => (

            <div
              className="col-lg-3 col-md-6"
              key={index}
            >

              <div className="client-card card shadow h-100">

                <div className="card-body text-center">

                  <img
                    src={cliente.logo}
                    alt={cliente.nombre}
                    className="img-fluid mb-4"
                    style={{
                      height: "80px",
                      objectFit: "contain"
                    }}
                  />

                  <h5>{cliente.nombre}</h5>

                  <p className="text-muted">

                    {cliente.trabajo}

                  </p>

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