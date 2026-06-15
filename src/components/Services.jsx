import {
  FaLaptop,
  FaTools,
  FaCamera,
  FaDesktop,
  FaDownload,
  FaGlobe
} from "react-icons/fa";

function Services() {

  const servicios = [
  {
    icono: <FaLaptop size={50} />,
    titulo: "Soporte Técnico",
    texto: "Diagnóstico, reparación y solución de problemas de hardware y software."
  },
  {
    icono: <FaTools size={50} />,
    titulo: "Mantenimiento",
    texto: "Limpieza, optimización y mantenimiento preventivo de equipos."
  },
  {
    icono: <FaCamera size={50} />,
    titulo: "Cámaras de Seguridad",
    texto: "Instalación y configuración de sistemas CCTV para hogares y negocios."
  },
  {
    icono: <FaDesktop size={50} />,
    titulo: "Soporte Remoto",
    texto: "Asistencia técnica inmediata sin necesidad de desplazamiento."
  },
  {
    icono: <FaDownload size={50} />,
    titulo: "Instalación de Programas",
    texto: "Instalación y configuración de software según tus necesidades."
  },
  {
    icono: <FaGlobe size={50} />,
    titulo: "Desarrollo Web",
    texto: "Sitios web modernos, responsivos y optimizados para tu negocio."
  }
];

  return (
    <section id="servicios" className="py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          Nuestros Servicios
        </h2>

        <div className="row">

          {servicios.map((item, index) => (

            <div
              className="col-lg-4 col-md-6 text-center mb-4"
              key={index}
            >
              <div className="card h-100 shadow border-0 service-card">

                <div className="card-body">

                  {item.icono}

                  <h5 className="mt-3">
                    {item.titulo}
                  </h5>

                  <p>{item.texto}</p>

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