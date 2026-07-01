import 'bootstrap/dist/css/bootstrap.min.css';

const Middle = () => {
  return (
    <>
      <div className="py-2" style={{ backgroundColor: "rgba(14, 61, 49, 0.74)" }}>
        <div className="container text-white">
          <div className="row align-items-center">
            <div className="col-12 col-md-6 text-center text-md-start small">
               Livraison gratuite dès 50000f | Paiement sécurisé
            </div>
            <div className="col-12 col-md-6 text-center text-md-end small d-none d-md-block">
              🔧 Besoin d'aide ? 01 23 45 67 89
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Middle;
