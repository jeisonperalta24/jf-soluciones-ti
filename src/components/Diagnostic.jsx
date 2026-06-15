function Diagnostic() {
  return (
    <section className="py-5 bg-warning">

      <div className="container text-center">

        <h2 className="fw-bold">
          ¿Tu computador está lento o presenta fallas?
        </h2>

        <p className="lead mt-3">
          Recibe orientación inicial y atención rápida para
          solucionar problemas de software, hardware,
          redes o cámaras de seguridad.
        </p>

        <div className="row mt-4">

          <div className="col-md-3">
            <h5>✓ Diagnóstico Inicial</h5>
          </div>

          <div className="col-md-3">
            <h5>✓ Soporte Remoto</h5>
          </div>

          <div className="col-md-3">
            <h5>✓ Servicio a Domicilio</h5>
          </div>

          <div className="col-md-3">
            <h5>✓ Cotización sin Compromiso</h5>
          </div>

        </div>

        <div className="mt-4">

          <a
            href="https://wa.me/573058163276"
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark btn-lg"
          >
            Solicitar por WhatsApp
          </a>

        </div>

      </div>

    </section>
  );
}

export default Diagnostic;