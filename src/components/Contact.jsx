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
    .then(
      () => {
        alert("Mensaje enviado correctamente");
        form.current.reset();
      },
      (error) => {
        alert("Error al enviar el mensaje");
        console.log(error);
      }
    );
  };

  return (
    <section id="contacto" className="py-5">

      <div className="container">

        <h2 className="text-center mb-5">
          Contáctanos
        </h2>

        <div className="row">

          <div className="col-md-6">

            <form ref={form} onSubmit={enviarCorreo}>

              <input
                type="text"
                name="nombre"
                className="form-control mb-3"
                placeholder="Nombre completo"
                required
              />

              <input
                type="email"
                name="correo"
                className="form-control mb-3"
                placeholder="Correo electrónico"
                required
              />

              <input
                type="text"
                name="telefono"
                className="form-control mb-3"
                placeholder="Teléfono"
                required
              />

              <textarea
                name="mensaje"
                className="form-control"
                rows="5"
                placeholder="Cuéntanos cómo podemos ayudarte"
                required
              ></textarea>

              <button
                type="submit"
                className="btn btn-primary mt-3"
              >
                Enviar Solicitud
              </button>

            </form>

          </div>

          <div className="col-md-6">

            <h4>Información de Contacto</h4>

            <p>
              📍 Colombia
            </p>

            <p>
              📱 WhatsApp: 305 816 3276
            </p>

            <p>
              📧 jfsolucionesti@gmail.com
            </p>

            <hr />

            <h5>
              Horario de Atención
            </h5>

            <p>
              Atención 24/7
            </p>

            <p>
              Soporte remoto y servicio a domicilio.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;