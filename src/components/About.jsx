import aboutImage from "../assets/images/about.jpg";
import { FaCheckCircle } from "react-icons/fa";

function About() {
  return (
    <section id="nosotros" className="py-5">

      <div className="container">

        <div className="row align-items-center g-5">

          <div className="col-lg-6">

            <img
              src={aboutImage}
              alt="JF Soluciones TI"
              className="img-fluid rounded-4 shadow-lg"
            />

          </div>

          <div className="col-lg-6">

            <span className="text-warning fw-bold">
              SOBRE NOSOTROS
            </span>

            <h2 className="fw-bold mt-2">
              Soluciones tecnológicas con experiencia y compromiso
            </h2>

            <p className="text-muted mt-4">

              En <strong>JF Soluciones TI</strong> ofrecemos servicios
              tecnológicos para hogares, negocios y empresas,
              brindando soluciones confiables en soporte técnico,
              mantenimiento de equipos, redes, servidores,
              cámaras de seguridad y desarrollo web.

            </p>

            <div className="mt-4">

              <p><FaCheckCircle className="text-warning me-2" /> Atención personalizada.</p>

              <p><FaCheckCircle className="text-warning me-2" /> Servicio presencial y remoto.</p>

              <p><FaCheckCircle className="text-warning me-2" /> Soluciones para hogares y empresas.</p>

              <p><FaCheckCircle className="text-warning me-2" /> Compromiso con la calidad y la seguridad.</p>

            </div>

            <a
              href="#servicios"
              className="btn btn-warning mt-4"
            >
              Conoce nuestros servicios
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;