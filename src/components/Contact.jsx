import { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const form = useRef();

  const enviarCorreo = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_5b9e1tl",
      "template_vlr98zt",
      form.current,
      "NYYG5r2N44iiJThei"
    )
    .then(() => {
      alert("✅ Solicitud enviada correctamente.");
      form.current.reset();
    })
    .catch((error) => {
      alert("❌ Ocurrió un error al enviar la solicitud.");
      console.log(error);
    });
  };

  return (
    <section id="contacto" className="py-5 bg-light">

      <div className="container">

        <div className="text-center mb-5">

          <span className="text-warning fw-bold">
            CONTÁCTANOS
          </span>

          <h2 className="fw-bold mt-2">
            Solicita una Cotización
          </h2>

          <p className="text-muted">
            Estamos listos para ayudarte con soporte técnico,
            mantenimiento, redes, cámaras de seguridad y desarrollo web.
          </p>

        </div>

        <div className="row g-4">

          {/* FORMULARIO */}

          <div className="col-lg-7">

            <div className="card border-0 shadow-lg rounded-4">

              <div className="card-body p-4">

                <form ref={form} onSubmit={enviarCorreo}>

                  <div className="mb-3">

                    <input
                      type="text"
                      name="nombre"
                      className="form-control form-control-lg"
                      placeholder="Nombre completo"
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <input
                      type="email"
                      name="correo"
                      className="form-control form-control-lg"
                      placeholder="Correo electrónico"
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <input
                      type="text"
                      name="telefono"
                      className="form-control form-control-lg"
                      placeholder="Número de celular"
                      required
                    />

                  </div>

                  <div className="mb-3">

                    <textarea
                      name="mensaje"
                      rows="6"
                      className="form-control"
                      placeholder="Describe brevemente el servicio que necesitas..."
                      required
                    ></textarea>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-warning btn-lg w-100 fw-bold"
                  >
                    Solicitar Cotización
                  </button>

                </form>

              </div>

            </div>

          </div>

          {/* INFORMACIÓN */}

          <div className="col-lg-5">

            <div className="card border-0 shadow-lg rounded-4 h-100">

              <div className="card-body p-4">

                <h3 className="fw-bold text-primary mb-4">
                  Información de Contacto
                </h3>

                <p>
                  📍 Bogotá D.C. - Colombia
                </p>

                <p>
                  📱 <strong>311 731 7968</strong>
                </p>

                <p>
                  ✉ info@jfsolucionesti.co
                </p>

                <p>
                  🌐 www.jfsolucionesti.co
                </p>

                <hr />

                <h5 className="fw-bold">
                  Horario de Atención
                </h5>

                <p className="mb-2">
                  Atención 7/24
                </p>

                <p>
                  .
                </p>

                <hr />

                <a
                  href="https://wa.me/573117317968"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-success w-100"
                >
                  Hablar por WhatsApp
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;