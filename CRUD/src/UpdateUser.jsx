import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateUser = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
    const [adress, setAdress] = useState("");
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
    <div className="d-flex vh-100 justify-content-center bg-primary align-items-center">
      <div className="w-50 bg-white rounded p-4 shadow">
        <form onSubmit={updateUser}>
          <h3 className="text-center mb-4">Update User</h3>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Name"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="age" className="form-label">Age</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter Age"
              className="form-control"
              required
            />
          </div>
            <div className="mb-3">
            <label htmlFor="age" className="form-label">Adress</label>
            <input
              type="text"
              id="adress"
              value={adress}
              onChange={(e) => setAdress(e.target.value)}
              placeholder="Enter Adress"
              className="form-control"
              required
            />
          </div>
          <button type="submit" className="btn btn-success w-100">Update</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
