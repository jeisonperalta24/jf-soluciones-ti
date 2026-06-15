import {
  FaHeadset,
  FaLaptopMedical,
  FaTools,
  FaShieldAlt,
  FaClock,
  FaHandshake
} from "react-icons/fa";

function WhyUs() {

  const ventajas = [
    {
      icono: <FaClock size={40} />,
      titulo: "Atención 24/7",
      texto: "Disponibilidad permanente para atender emergencias y requerimientos tecnológicos."
    },
    {
      icono: <FaLaptopMedical size={40} />,
      titulo: "Diagnóstico Profesional",
      texto: "Identificamos rápidamente la causa del problema y proponemos la mejor solución."
    },
    {
      icono: <FaHeadset size={40} />,
      titulo: "Soporte Remoto",
      texto: "Soluciones rápidas sin necesidad de desplazamientos cuando el caso lo permite."
    },
    {
      icono: <FaTools size={40} />,
      titulo: "Servicio a Domicilio",
      texto: "Atendemos hogares, oficinas, colegios, restaurantes y negocios."
    },
    {
      icono: <FaShieldAlt size={40} />,
      titulo: "Seguridad Tecnológica",
      texto: "Protegemos equipos, información y configuraciones críticas."
    },
    {
      icono: <FaHandshake size={40} />,
      titulo: "Compromiso y Garantía",
      texto: "Trabajamos con responsabilidad y respaldo en cada servicio realizado."
    }
  ];

  return (
    <section className="py-5 bg-light">

      <div className="container">

        <h2 className="text-center fw-bold mb-3">
          ¿Por Qué Elegir JF Soluciones TI?
        </h2>

        <p className="text-center text-muted mb-5">
          Más que soporte técnico, ofrecemos acompañamiento,
          experiencia y soluciones confiables para tus necesidades tecnológicas.
        </p>

        <div className="row">

          {ventajas.map((item, index) => (

            <div
              key={index}
              className="col-md-4 mb-4"
            >

              <div className="card service-card h-100 shadow-sm border-0">

                <div className="card-body text-center">

                  <div className="mb-3 text-warning">
                    {item.icono}
                  </div>

                  <h5>{item.titulo}</h5>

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

export default WhyUs;