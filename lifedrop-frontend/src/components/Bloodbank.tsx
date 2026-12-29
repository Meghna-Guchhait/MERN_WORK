import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

interface Availableblood {
  A_positive: number;
  A_negative: number;
  B_positive: number;
  B_negative: number;
  O_positive: number;
  O_negative: number;
  AB_positive: number;
  AB_negative: number;
}

interface Bloodbank {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  availableblood: Availableblood;
}

const Bloodbank = () => {

  const [bank, setBank] = useState<Bloodbank>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    availableblood: {
      A_positive: 0,
      A_negative: 0,
      B_positive: 0,
      B_negative: 0,
      O_positive: 0,
      O_negative: 0,
      AB_positive: 0,
      AB_negative: 0
    }
  });

  const [banks, setBanks] = useState<Bloodbank[]>([]);
  const [searchCity, setSearchCity] = useState("");
  const [editid, setEditid] = useState("");

  // Input value update
  const valupd = (e: any) => {

    const { name, value } = e.target;

    setBank({
      ...bank,
      [name]: value
    });
  };

  // Blood quantity update
  const bloodupd = (e: any) => {

    const { name, value } = e.target;

    setBank({
      ...bank,
      availableblood: {
        ...bank.availableblood,
        [name]: Number(value)
      }
    });
  };

  // Get all blood banks
  const getall = async () => {

    try {

      const result = await axios.get(
        "http://localhost:4000/bank/all"
      );

      setBanks(result.data.data);

    } catch (err) {

      console.log(err);

    }
  };

  // Add blood bank
  const add = async () => {

    try {

      const result = await axios.post(
        "http://localhost:4000/bank/add",
        bank
      );

      alert(result.data.message);

      clear();
      getall();

    } catch (err) {

      console.log(err);

    }
  };

  // Delete blood bank
  const del = async (id: string) => {

    try {

      const result = await axios.delete(
        `http://localhost:4000/bank/${id}`
      );

      alert(result.data.message);

      getall();

    } catch (err) {

      console.log(err);

    }
  };

  // Edit blood bank
  const edit = (item: Bloodbank) => {

    setBank(item);

    setEditid(item._id || "");

  };

  // Update blood bank
  const update = async () => {

    try {

      const result = await axios.put(
        `http://localhost:4000/bank/${editid}`,
        bank
      );

      alert(result.data.message);

      clear();
      getall();

    } catch (err) {

      console.log(err);

    }
  };

  // Search blood bank
  const search = async () => {

    if (searchCity === "") {

      getall();

      return;
    }

    try {

      const result = await axios.get(
        "http://localhost:4000/bank/search",
        {
          params: {
            city: searchCity
          }
        }
      );

      setBanks(result.data.data);

    } catch (err) {

      console.log(err);

    }
  };

  // Clear form
  const clear = () => {

    setBank({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      availableblood: {
        A_positive: 0,
        A_negative: 0,
        B_positive: 0,
        B_negative: 0,
        O_positive: 0,
        O_negative: 0,
        AB_positive: 0,
        AB_negative: 0
      }
    });

    setEditid("");

  };

  // Get data when page loads
  useEffect(() => {

    getall();

  }, []);

  return (

    <div className="container-fluid bg-light min-vh-100 p-4">

      {/* PAGE TITLE */}

      <h1 className="text-danger fw-bold mb-4"> 🩸 Blood Bank </h1>

  <Link to="/" className="btn btn-primary mb-3"> Back to Home </Link>

 {/* FORM CARD */}

      <div className="card shadow-sm mb-4">
          <div className="card-header bg-danger text-white">

          <h4 className="mb-0">
            {editid ? "Update Blood Bank" : "Add Blood Bank"}
          </h4>

        </div>

    <div className="card-body">
    <div className="row g-3">

 {/* Name */}

 <div className="col-md-6">
<label className="form-label fw-bold"> Blood Bank Name </label>
<input type="text" name="name" value={bank.name} onChange={valupd} className="form-control" placeholder="Enter blood bank name"/>

            </div>
 {/* Email */}
 <div className="col-md-6">
 <label className="form-label fw-bold"> Email </label>

 <input type="email" name="email" value={bank.email} onChange={valupd} className="form-control" placeholder="Enter email"/>

            </div>

 {/* Phone */}

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                value={bank.phone}
                onChange={valupd}
                className="form-control"
                placeholder="Enter phone"
              />

            </div>


            {/* Address */}

            <div className="col-md-8">

              <label className="form-label fw-bold">
                Address
              </label>

              <input
                type="text"
                name="address"
                value={bank.address}
                onChange={valupd}
                className="form-control"
                placeholder="Enter address"
              />

            </div>


            {/* City */}

            <div className="col-md-4">

              <label className="form-label fw-bold">
                City
              </label>

              <input
                type="text"
                name="city"
                value={bank.city}
                onChange={valupd}
                className="form-control"
                placeholder="Enter city"
              />

            </div>


            {/* State */}

            <div className="col-md-4">

              <label className="form-label fw-bold">
                State
              </label>

              <input
                type="text"
                name="state"
                value={bank.state}
                onChange={valupd}
                className="form-control"
                placeholder="Enter state"
              />

            </div>


            {/* Pincode */}

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Pincode
              </label>

              <input
                type="text"
                name="pincode"
                value={bank.pincode}
                onChange={valupd}
                className="form-control"
                placeholder="Enter pincode"
              />

            </div>

          </div>


          {/* BLOOD STOCK */}

          <h5 className="mt-4 mb-3 text-danger">
            Available Blood Stock
          </h5>

          <div className="row g-3">

            <div className="col-md-3">
              <label className="form-label fw-bold">A+</label>
              <input
                type="number"
                name="A_positive"
                value={bank.availableblood.A_positive}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">A-</label>
              <input
                type="number"
                name="A_negative"
                value={bank.availableblood.A_negative}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">B+</label>
              <input
                type="number"
                name="B_positive"
                value={bank.availableblood.B_positive}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">B-</label>
              <input
                type="number"
                name="B_negative"
                value={bank.availableblood.B_negative}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">O+</label>
              <input
                type="number"
                name="O_positive"
                value={bank.availableblood.O_positive}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">O-</label>
              <input
                type="number"
                name="O_negative"
                value={bank.availableblood.O_negative}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">AB+</label>
              <input
                type="number"
                name="AB_positive"
                value={bank.availableblood.AB_positive}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-bold">AB-</label>
              <input
                type="number"
                name="AB_negative"
                value={bank.availableblood.AB_negative}
                onChange={bloodupd}
                className="form-control"
                min="0"
              />
            </div>

          </div>


          {/* BUTTONS */}

          <div className="mt-4">

            {editid ? (

              <button
                className="btn btn-warning me-2"
                onClick={update}
              >
                UPDATE
              </button>

            ) : (

              <button
                className="btn btn-danger me-2"
                onClick={add}
              >
                INSERT
              </button>

            )}

            <button
              className="btn btn-secondary"
              onClick={clear}
            >
              CLEAR
            </button>

          </div>

        </div>

      </div>


      {/* SEARCH */}

      <div className="card shadow-sm mb-4">

        <div className="card-header bg-dark text-white">

          <h5 className="mb-0">
            🔎 Search Blood Bank
          </h5>

        </div>


        <div className="card-body">

          <div className="row align-items-end">

            <div className="col-md-5">

              <label className="form-label fw-bold">
                Enter City
              </label>

              <input
                type="text"
                value={searchCity}
                onChange={(e) =>
                  setSearchCity(e.target.value)
                }
                className="form-control"
                placeholder="Enter city"
              />

            </div>


            <div className="col-md-auto mt-3">

              <button
                className="btn btn-primary me-2"
                onClick={search}
              >
                SEARCH
              </button>

              <button
                className="btn btn-secondary"
                onClick={getall}
              >
                SHOW ALL
              </button>

            </div>

          </div>

        </div>

      </div>


      {/* BLOOD BANK LIST */}

      <div className="card shadow-sm">

        <div className="card-header bg-danger text-white">

          <h4 className="mb-0">
            🏥 Blood Bank List
          </h4>

        </div>


        <div className="card-body">

          <div className="row g-4">

            {banks.map((item) => (

              <div
                className="col-md-6 col-lg-4"
                key={item._id}
              >

                <div className="card h-100 shadow-sm">

                  <div className="card-header bg-dark text-white">

                    <h5 className="mb-0">
                      🏥 {item.name}
                    </h5>

                  </div>


                  <div className="card-body">

                    <p>
                      <strong>Email:</strong> {item.email}
                    </p>

                    <p>
                      <strong>Phone:</strong> {item.phone}
                    </p>

                    <p>
                      <strong>Address:</strong> {item.address}
                    </p>

                    <p>
                      <strong>City:</strong> {item.city}
                    </p>

                    <p>
                      <strong>State:</strong> {item.state}
                    </p>

                    <p>
                      <strong>Pincode:</strong> {item.pincode}
                    </p>


                    {/* BLOOD STOCK */}

                    <h6 className="text-danger fw-bold mt-3">
                      Available Blood
                    </h6>

                    <div className="row g-2">

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          A+ : {item.availableblood?.A_positive}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          A- : {item.availableblood?.A_negative}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          B+ : {item.availableblood?.B_positive}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          B- : {item.availableblood?.B_negative}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          O+ : {item.availableblood?.O_positive}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          O- : {item.availableblood?.O_negative}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          AB+ : {item.availableblood?.AB_positive}
                        </span>
                      </div>

                      <div className="col-6">
                        <span className="badge bg-danger w-100 p-2">
                          AB- : {item.availableblood?.AB_negative}
                        </span>
                      </div>

                    </div>

                  </div>


                  {/* CARD FOOTER */}

                  <div className="card-footer bg-white">

                    <button
                      className="btn btn-warning me-2"
                      onClick={() => edit(item)}
                    >
                      EDIT
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        del(item._id || "")
                      }
                    >
                      DELETE
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Bloodbank;