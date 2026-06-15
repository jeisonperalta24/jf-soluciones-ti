import {
  FaCheckCircle
} from "react-icons/fa";

function WhyUs() {
  return (
    <section className="py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          ¿Por Qué Elegirnos?
        </h2>

        <div className="row">

          <div className="col-md-3">
            <FaCheckCircle size={40} />
            <h5>Experiencia</h5>
          </div>

          <div className="col-md-3">
            <FaCheckCircle size={40} />
            <h5>Soporte Remoto</h5>
          </div>

          <div className="col-md-3">
            <FaCheckCircle size={40} />
            <h5>Atención Rápida</h5>
          </div>

          <div className="col-md-3">
            <FaCheckCircle size={40} />
            <h5>Garantía</h5>
          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyUs;