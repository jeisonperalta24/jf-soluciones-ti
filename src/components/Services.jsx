import {
  FaLaptop,
  FaServer,
  FaCamera,
  FaCode
} from "react-icons/fa";

import servicesImage from "../assets/images/banners/services.jpg";

function Services() {

  const servicios = [
    {
      icono: <FaLaptop size={40} />,
      titulo: "Soporte Técnico",
      texto: "Mantenimiento preventivo, correctivo y optimización de computadores."
    },
    {
      icono: <FaServer size={40} />,
      titulo: "Servidores y Redes",
      texto: "Configuración, administración y mantenimiento de infraestructura TI."
    },
    {
      icono: <FaCamera size={40} />,
      titulo: "Cámaras de Seguridad",
      texto: "Instalación, configuración y monitoreo de sistemas CCTV."
    },
    {
      icono: <FaCode size={40} />,
      titulo: "Desarrollo Web",
      texto: "Diseño de páginas web modernas, rápidas y adaptables."
    }
  ];

  return (
    <section id="servicios" className="py-5 bg-light">

      <div className="container">

        <div className="row align-items-center mb-5">

          <div className="col-lg-6">

            <span className="text-warning fw-bold">
              NUESTROS SERVICIOS
            </span>

            <h2 className="fw-bold mt-2">
              Soluciones tecnológicas para hogares y empresas
            </h2>

            <p className="text-muted mt-3">

              Ofrecemos servicios especializados para mantener
              la infraestructura tecnológica de nuestros clientes
              funcionando de manera segura, rápida y eficiente.

            </p>

          </div>

          <div className="col-lg-6">

            <img
              src={servicesImage}
              alt="Servicios"
              className="img-fluid rounded-4 shadow-lg"
            />

          </div>

        </div>

        <div className="row g-4">

          {servicios.map((item, index) => (

            <div className="col-lg-3 col-md-6" key={index}>

              <div className="card service-card border-0 shadow h-100">

                <div className="card-body text-center">

                  {item.icono}

                  <h5 className="mt-4">
                    {item.titulo}
                  </h5>

                  <p className="text-muted">
                    {item.texto}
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

export default Services;