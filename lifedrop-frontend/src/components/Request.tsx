import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

interface Bloodrequest {
  _id?: string;
  patientname: string;
  bloodgroup: string;
  unit: number;
  hospitalname: string;
  location: string;
  contact: string;
  requireddate: string;
  reason: string;
  status: string;
}

const Request = () => {

  const [request, setRequest] = useState<Bloodrequest>({
    patientname: "",
    bloodgroup: "",
    unit: 1,
    hospitalname: "",
    location: "",
    contact: "",
    requireddate: "",
    reason: "",
    status: "Pending"
  });

  const [requests, setRequests] = useState<Bloodrequest[]>([]);
  const [searchBloodgroup, setSearchBloodgroup] = useState("");
  const [editid, setEditid] = useState("");

  const valupd = (e: any) => {
    const { name, value } = e.target;

    setRequest({
      ...request,
      [name]: name === "unit" ? Number(value) : value
    });
  };

  const getall = async () => {
    const result = await axios.get(
      "http://localhost:4000/bloodrequest/all"
    );

    setRequests(result.data.data);
  };

  const add = async () => {
    const result = await axios.post(
      "http://localhost:4000/bloodrequest/add",
      request
    );

    alert(result.data.message);

    clear();
    getall();
  };

  const del = async (id: string) => {
    const result = await axios.delete(
      `http://localhost:4000/bloodrequest/${id}`
    );

    alert(result.data.message);

    getall();
  };

  const edit = (item: any) => {

    setRequest({
      patientname: item.patientname,
      bloodgroup: item.bloodgroup,
      unit: item.unit,
      hospitalname: item.hospitalname,
      location: item.location,
      contact: item.contact,
      requireddate: item.requireddate
        ? item.requireddate.split("T")[0]
        : "",
      reason: item.reason,
      status: item.status
    });

    setEditid(item._id || "");
  };

  const update = async () => {

    const result = await axios.put(
      `http://localhost:4000/bloodrequest/${editid}`,
      request
    );

    alert(result.data.message);

    clear();
    getall();
  };

  const search = async () => {

  if (!searchBloodgroup) {
    getall();
    return;
  }

  const result = await axios.get(
    "http://localhost:4000/bloodrequest/search",
    {
      params: {
        bloodgroup: searchBloodgroup
      }
    }
  );

  setRequests(result.data.data);
};

  const clear = () => {

    setRequest({
      patientname: "",
      bloodgroup: "",
      unit: 1,
      hospitalname: "",
      location: "",
      contact: "",
      requireddate: "",
      reason: "",
      status: "Pending"
    });

    setEditid("");
  };

  useEffect(() => {
    getall();
  }, []);

  return (

    <div className="container-fluid bg-light min-vh-100 p-4">

      <h2 className="text-danger fw-bold mb-4">
        🩸 Blood Request
      </h2>
  <Link to="/" className="btn btn-primary mb-3"> Back to Home </Link>

      <div className="card shadow-sm mb-4">

        <div className="card-header bg-danger text-white">
          <h5 className="mb-0">Blood Request Form</h5>
        </div>

        <div className="card-body">

          <div className="row g-3">

            <div className="col-md-6">

              <label className="form-label fw-bold">
                Patient Name
              </label>

              <input
                name="patientname"
                value={request.patientname}
                onChange={valupd}
                className="form-control"
                placeholder="Enter patient name"
              />

            </div>

            <div className="col-md-6">

              <label className="form-label fw-bold">
                Blood Group
              </label>

              <select
                name="bloodgroup"
                value={request.bloodgroup}
                onChange={valupd}
                className="form-select"
              >

                <option value="">Select</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>

              </select>

            </div>

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Unit
              </label>

              <input
                type="number"
                name="unit"
                value={request.unit}
                onChange={valupd}
                className="form-control"
                min="1"
              />

            </div>

            <div className="col-md-8">

              <label className="form-label fw-bold">
                Hospital Name
              </label>

              <input
                name="hospitalname"
                value={request.hospitalname}
                onChange={valupd}
                className="form-control"
                placeholder="Enter hospital name"
              />

            </div>


            {/* Location */}

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Location (City)
              </label>

              <input
                name="location"
                value={request.location}
                onChange={valupd}
                className="form-control"
                placeholder="Enter city"
              />

            </div>


            {/* Contact */}

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Contact
              </label>

              <input
                name="contact"
                value={request.contact}
                onChange={valupd}
                className="form-control"
                placeholder="Contact number"
              />

            </div>


            <div className="col-md-4">

              <label className="form-label fw-bold">
                Required Date
              </label>

              <input
                type="date"
                name="requireddate"
                value={request.requireddate}
                onChange={valupd}
                className="form-control"
              />

            </div>

            <div className="col-md-8">

              <label className="form-label fw-bold">
                Reason
              </label>

              <input
                name="reason"
                value={request.reason}
                onChange={valupd}
                className="form-control"
                placeholder="Enter reason"
              />

            </div>

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Status
              </label>

              <select
                name="status"
                value={request.status}
                onChange={valupd}
                className="form-select"
              >

                <option value="Pending">Pending</option>
                <option value="Fulfilled">Fulfilled</option>
                <option value="Cancelled">Cancelled</option>

              </select>

            </div>

          </div>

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


      <div className="card shadow-sm mb-4">

        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">🔎 Search</h5>
        </div>

        <div className="card-body">

          <div className="row align-items-end">

            <div className="col-md-4">

              <label className="form-label fw-bold">
                Blood Group
              </label>

              <select
                value={searchBloodgroup}
                onChange={(e) =>
                  setSearchBloodgroup(e.target.value)
                }
                className="form-select"
              >

                <option value="">All</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>

              </select>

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


      <div className="card shadow-sm">

        <div className="card-header bg-danger text-white">

          <h5 className="mb-0">
            🩸 Blood Request List
          </h5>

        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-dark">

                <tr>
                  <th>Patient</th>
                  <th>Group</th>
                  <th>Unit</th>
                  <th>Hospital</th>
                  <th>Location</th>
                  <th>Contact</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {requests.map((item: any) => (

                  <tr key={item._id}>

                    <td>{item.patientname}</td>

                    <td>
                      <span className="badge bg-danger">
                        {item.bloodgroup}
                      </span>
                    </td>

                    <td>{item.unit}</td>

                    <td>{item.hospitalname}</td>

                    <td>{item.location}</td>

                    <td>{item.contact}</td>

                    <td>
                      {item.requireddate?.split("T")[0]}
                    </td>

                    <td>

                      <span
                        className={
                          item.status === "Pending"
                            ? "badge bg-warning text-dark"
                            : item.status === "Fulfilled"
                            ? "badge bg-success"
                            : "badge bg-secondary"
                        }
                      >
                        {item.status}
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => edit(item)}
                      >
                        EDIT
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => del(item._id)}
                      >
                        DELETE
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Request;