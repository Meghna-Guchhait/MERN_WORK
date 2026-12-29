import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

interface Donor {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  bloodgroup: string;
  location: string;
  available: boolean;
}

const Donors = () => {

  const [info, setInfo] = useState<Donor>({
    name: "",
    email: "",
    phone: "",
    bloodgroup: "",
    location: "",
    available: true
  });

  const [donors, setDonors] = useState<Donor[]>([]);
  const [editid, setEditid] = useState("");
  const [searchgroup, setSearchgroup] = useState("");


  // Input value update
  const valupd = (e: any) => {

    const { name, value } = e.target;

    setInfo({
      ...info,
      [name]: name === "available"
        ? value === "true"
        : value
    });

  };


  // Add donor
  const add = async () => {

    try {

      const result = await axios.post(
        "http://localhost:4000/blooddonor/add",
        info
      );

      alert(result.data.message);

      clear();

      getall();

    } catch (err) {

      console.log(err);

    }

  };


  // Get all donors
  const getall = async () => {

    try {

      const result = await axios.get(
        "http://localhost:4000/blooddonor/all"
      );

      setDonors(result.data.data);

    } catch (err) {

      console.log(err);

    }

  };


  // Delete donor
  const del = async (id: string) => {

    try {

      const result = await axios.delete(
        `http://localhost:4000/blooddonor/${id}`
      );

      alert(result.data.message);

      getall();

    } catch (err) {

      console.log(err);

    }

  };


  // Edit donor
  const edit = (item: Donor) => {

    setInfo({
      name: item.name,
      email: item.email,
      phone: item.phone,
      bloodgroup: item.bloodgroup,
      location: item.location,
      available: item.available
    });

    setEditid(item._id || "");

  };

// Update donor
  const update = async () => {

    try {

      const result = await axios.put(
        `http://localhost:4000/blooddonor/${editid}`,
        info
      );

      alert(result.data.message);
        clear();
        getall();

    } catch (err) {
      console.log(err);

    }

  };

  // Search donor
  const search = async () => {
    if (searchgroup === "") {
        getall();
        return;
    }

    try {
      const result = await axios.get(
        "http://localhost:4000/blooddonor/search",
        {
          params: {
            bloodgroup: searchgroup
          }
        }
      );
      setDonors(result.data.data);

    } catch (err) {
      console.log(err);
        }
  };

  // Clear form
  const clear = () => {

    setInfo({
      name: "",
      email: "",
      phone: "",
      bloodgroup: "",
      location: "",
      available: true
    });

    setEditid("");

  };

    useEffect(() => {
      getall();
        }, []);

  return (

    <div className="container-fluid bg-light min-vh-100 p-4">

      {/* PAGE TITLE */}
<h1 className="text-danger fw-bold mb-4">🩸 Blood Donor </h1>
  <Link to="/" className="btn btn-primary mb-3"> Back to Home </Link>

      {/* DONOR FORM */}
<div className="card shadow-sm mb-4">
<div className="card-header bg-danger text-white">
<h4 className="mb-0">{editid ? "Update Donor" : "Add Donor"}</h4>
</div>

<div className="card-body">
<div className="row g-3">

{/* Name */}

<div className="col-md-6">
<label className="form-label fw-bold"> Donor Name </label>
<input type="text" name="name" value={info.name} onChange={valupd} className="form-control" placeholder="Enter donor name" />
</div>

{/* Email */}

<div className="col-md-6">
<label className="form-label fw-bold"> Email </label>
<input type="email" name="email" value={info.email} onChange={valupd} className="form-control" placeholder="Enter email"/>
</div>

{/* Phone */}
<div className="col-md-4">
<label className="form-label fw-bold"> Phone </label>
<input type="text" name="phone" value={info.phone} onChange={valupd} className="form-control" placeholder="Enter phone number" />
 </div>

 {/* Blood Group */}
<div className="col-md-4">
<label className="form-label fw-bold"> Blood Group </label>
<select name="bloodgroup" value={info.bloodgroup} onChange={valupd} className="form-select" >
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

{/* Location */}

<div className="col-md-4">
<label className="form-label fw-bold"> Location </label>
<input type="text" name="location" value={info.location} onChange={valupd} className="form-control" placeholder="Enter location" />

</div>

 {/* Availability */}

<div className="col-md-4">
<label className="form-label fw-bold"> Donor Availability </label>

<select name="available" value={info.available.toString()} onChange={valupd} className="form-select">
            <option value="true">Available</option>
            <option value="false">Not Available</option>
</select>

</div>
</div>


{/* BUTTONS */}

<div className="mt-4">
{editid ? (

<button className="btn btn-warning me-2" onClick={update}> UPDATE </button>
) : (

<button className="btn btn-danger me-2" onClick={add}>INSERT</button>

)}

<button className="btn btn-secondary" onClick={clear}>CLEAR</button>

</div>
</div>
</div>

{/* SEARCH */}

<div className="card shadow-sm mb-4">
<div className="card-header bg-dark text-white">

<h5 className="mb-0">🔎 Search Donor</h5>

</div>

<div className="card-body">
<div className="row align-items-end">
<div className="col-md-5">
<label className="form-label fw-bold"> Blood Group </label>

<select
value={searchgroup}
onChange={(e) =>
  setSearchgroup(e.target.value)
}
className="form-select"
>

<option value="">
  Select Blood Group
</option>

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

<button className="btn btn-primary me-2" onClick={search}>SEARCH</button>

<button className="btn btn-secondary" onClick={getall}>SHOW ALL</button>
    </div>
    </div>
    </div>
    </div>

{/* DONOR LIST */}

<div className="card shadow-sm">

<div className="card-header bg-danger text-white">

<h4 className="mb-0">🩸 Donor List</h4>
</div>
<div className="card-body">
<div className="row g-4">

  {donors.map((item) => (
  <div
className="col-md-6 col-lg-4"
key={item._id} >

<div className="card h-100 shadow-sm">
<div className="card-header bg-dark text-white">

<h5 className="mb-0">👤 {item.name}</h5>

</div>


<div className="card-body">

<p>
  <strong>Email:</strong> {item.email}
</p>

<p>
  <strong>Phone:</strong> {item.phone}
</p>

<p>
  <strong>Blood Group:</strong>{" "}

  <span className="badge bg-danger">
{item.bloodgroup}
</span>

</p>

<p>
<strong>Location:</strong> {item.location}
</p>

<p>
<strong>Availability:</strong>{" "}

{item.available ? (

<span className="badge bg-success">Available</span>

) : (

<span className="badge bg-secondary">Not Available</span>

)}

</p>

</div>

<div className="card-footer bg-white">

<button className="btn btn-warning me-2" onClick={() => edit(item)}>EDIT</button>

<button className="btn btn-danger" onClick={() =>del(item._id || "")}>DELETE</button>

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

export default Donors;