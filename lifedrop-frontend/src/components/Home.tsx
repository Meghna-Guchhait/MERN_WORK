import { Link } from "react-router-dom";

const Home = () => {

  return (

    <div className="container-fluid bg-light min-vh-100">

      <nav className="navbar navbar-dark bg-danger px-4">

        <span className="navbar-brand fs-3 fw-bold"> 🩸 LifeDrop </span>

        <div>

          <Link to="/" className="btn btn-light me-2"> 🏠 Home </Link>

          <Link to="/donors" className="btn btn-light me-2">🩸 Donors </Link>

          <Link to="/bloodbank" className="btn btn-light me-2"> 🏥 Blood Bank </Link>

          <Link to="/request" className="btn btn-light"> 📋 Blood Request </Link>

        </div>

      </nav>

      <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-md-7">

            <h1 className="display-4 fw-bold text-danger"> Welcome to LifeDrop </h1>

            <h3 className="text-dark mt-3"> Connecting Blood Donors with Those in Need </h3>

            <p className="lead text-secondary mt-3">
              LifeDrop is a blood management system that helps
              connect blood donors, blood banks and patients
              who need blood.
            </p>

          </div>


          <div className="col-md-5 text-center">

            <div className="card shadow-lg border-0">

              <div className="card-body p-5">

                <div className="display-1"> 🩸 </div>

                <h2 className="text-danger mt-3"> Save Lives </h2>

                <p className="text-secondary"> Every blood donation can help someone in need. </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="container pb-5">

        <h2 className="text-center fw-bold mb-4"> What would you like to do? </h2>


        <div className="row g-4">

          <div className="col-md-4">

            <div className="card h-100 shadow-sm text-center">

              <div className="card-body p-4">

                <div className="display-4 mb-3"> 🩸 </div>

                <h3 className="card-title"> Blood Donors </h3>

                <p className="card-text text-secondary"> Add, search, update and manage blood donors. </p>

                <Link to="/donors" className="btn btn-danger"> Go to Donors </Link>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card h-100 shadow-sm text-center">

              <div className="card-body p-4">

                <div className="display-4 mb-3"> 🏥 </div>

                <h3 className="card-title"> Blood Bank </h3>

                <p className="card-text text-secondary">
                  Manage blood banks and available blood
                  stock.
                </p>

                <Link to="/bloodbank" className="btn btn-danger"> Go to Blood Bank </Link>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card h-100 shadow-sm text-center">

              <div className="card-body p-4">

                <div className="display-4 mb-3"> 📋 </div>

                <h3 className="card-title"> Blood Request </h3>

                <p className="card-text text-secondary">
                  Create and manage blood requests for
                  patients.
                </p>

                <Link to="/request" className="btn btn-danger"> Go to Requests </Link>

              </div>

            </div>

          </div>


        </div>

      </div>

      <footer className="bg-dark text-white text-center py-3">

        <p className="mb-0">
          © 2026 LifeDrop | Blood Connect System
        </p>

      </footer>

    </div>

  );

};

export default Home;