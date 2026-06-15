import catering from "../assets/images/clientes/catering-place.png";
import anhelos from "../assets/images/clientes/anhelos.png";
import colegio from "../assets/images/clientes/mayor-inglaterra.png";
import mrclean from "../assets/images/clientes/mr-clean.png";

function Clients() {

  const clientes = [
    {
      nombre: "",
      logo: catering,
      web: "https://cateringplace.com.co/"
    },
    {
      nombre: "",
      logo: anhelos,
      web: "https://anheloswedding.com.co/"
    },
    {
      nombre: "",
      logo: colegio,
      web: "https://www.mayordeinglaterra.edu.co/"
    },
    {
      nombre: "",
      logo: mrclean,
      web: "https://cleanservice.com.co/"
    }
  ];

  return (
    <section className="py-5 bg-light">

      <div className="container">

        <h2 className="text-center fw-bold">
          Empresas que confían en nosotros
        </h2>

        <p className="text-center text-muted mb-5">
          Hemos brindado soporte tecnológico,
          mantenimiento y soluciones digitales
          a diferentes organizaciones.
        </p>

        <div className="row">

          {clientes.map((cliente, index) => (

            <div
              key={index}
              className="col-md-3 mb-4"
            >

              <div className="card client-card shadow-sm h-100 text-center">

                <div className="card-body">

                  <img
                    src={cliente.logo}
                    alt={cliente.nombre}
                    className="img-fluid mb-3"
                    style={{
                      maxHeight: "90px",
                      objectFit: "contain"
                    }}
                  />

                  <h6>
                    {cliente.nombre}
                  </h6>

                  <a
                    href={cliente.web}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-primary btn-sm mt-2"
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