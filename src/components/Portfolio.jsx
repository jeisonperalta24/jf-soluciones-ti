function Portfolio() {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        <h2 className="text-center mb-5">
          Proyectos Realizados
        </h2>

        <div className="row">

          <div className="col-md-4">

            <div className="card shadow">

              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
                className="card-img-top"
              />

              <div className="card-body">
                <h5>Implementación de Servidores</h5>
              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow">

              <img
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3"
                className="card-img-top"
              />

              <div className="card-body">
                <h5>Instalación de Cámaras</h5>
              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow">

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                className="card-img-top"
              />

              <div className="card-body">
                <h5>Desarrollo Web</h5>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Portfolio;