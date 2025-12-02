import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateUser = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
    const [adress, setAdress] = useState("");
    const [gender, setGender] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3001/getUser/${id}`)
      .then((result) => {
        if (result.data) {
          setName(result.data.name);
          setEmail(result.data.email);
          setAge(result.data.age);
            setAdress(result.data.adress);
             setGender(result.data.gender);
        }
      })
      .catch((err) => console.error("Error fetching user:", err));
  }, [id]);

  const updateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:3001/updateUser/${id}`, {
        name,
        email,
        age,
        adress,
        gender,
      });

      console.log("User updated:", response.data);
      alert("User updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user!");
      navigate("/");
    }
  };

return (
  <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
    <div className="col-11 col-md-6 col-lg-4 bg-white rounded-4 shadow-lg p-4">

      <h3 className="text-center mb-4 fw-bold text-primary">
        ✏️ Update User
      </h3>

      <form onSubmit={updateUser}>

        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Name"
            className="form-control form-control-lg"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            className="form-control form-control-lg"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="age" className="form-label fw-semibold">Age</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter Age"
            className="form-control form-control-lg"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="adress" className="form-label fw-semibold">Address</label>
          <input
            type="text"
            id="adress"
            value={adress}
            onChange={(e) => setAdress(e.target.value)}
            placeholder="Enter Address"
            className="form-control form-control-lg"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="gender" className="form-label fw-semibold">Gender</label>
          <select
            id="gender"
            name="gender"
            className="form-select form-select-lg"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 btn-lg rounded-3 mt-2"
        >
          Update User
        </button>
      </form>
    </div>
  </div>
);

};

export default UpdateUser;
