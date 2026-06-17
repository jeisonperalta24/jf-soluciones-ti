function HowItWorks() {

  const pasos = [
    {
      numero: "01",
      titulo: "Contáctanos",
      texto: "Escríbenos por WhatsApp, teléfono o formulario web."
    },
    {
      numero: "02",
      titulo: "Diagnóstico",
      texto: "Analizamos el problema y definimos la mejor solución."
    },
    {
      numero: "03",
      titulo: "Cotización",
      texto: "Te informamos costos, tiempos y alcance del servicio."
    },
    {
      numero: "04",
      titulo: "Solución",
      texto: "Ejecutamos el servicio y verificamos su correcto funcionamiento."
    }
  ];

  return (
    <section className="py-5">

      <div className="container">

        <h2 className="text-center fw-bold mb-3">
          ¿Cómo Trabajamos?
        </h2>

        <p className="text-center text-muted mb-5">
          Un proceso simple, transparente y orientado a resultados.
        </p>

        <div className="row">

          {pasos.map((paso, index) => (

            <div
              key={index}
              className="col-lg-3 col-md-6 mb-4"
            >

              <div className="process-card h-100">

                <div className="process-number">
                  {paso.numero}
                </div>

                <h5 className="mt-4">
                  {paso.titulo}
                </h5>

                <p className="text-muted">
                  {paso.texto}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;