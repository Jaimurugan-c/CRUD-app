import React, { useState } from 'react';
import axios from 'axios';

import {useNavigate} from 'react-router-dom'
const CreateUser = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [adress, setAdress] = useState('');
    const [gender, setGender] = useState('');
  const navigate = useNavigate()

  const Submit = (e) => {
    e.preventDefault();
    
    axios.post("http://localhost:3001/createuser", { name, email, age, adress,gender })
      .then((result) => {
        console.log("User Created:", result.data);
        alert("User Created Successfully!");
        navigate('/')
      })
      .catch((err) => {
        console.error("Error Creating User:", err);
        alert("Error Creating User!");
      });
  };

return (
  <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
    <div className="col-11 col-md-6 col-lg-4 bg-white rounded-4 shadow-lg p-4">

      <h3 className="text-center mb-4 fw-bold text-success">
        ➕ Add New User
      </h3>

      <form onSubmit={Submit}>

        <div className="mb-3">
          <label htmlFor="name" className="form-label fw-semibold">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Enter Name"
            className="form-control form-control-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter Email"
            className="form-control form-control-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="age" className="form-label fw-semibold">Age</label>
          <input
            type="number"
            id="age"
            placeholder="Enter Age"
            className="form-control form-control-lg"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="adress" className="form-label fw-semibold">Address</label>
          <input
            type="text"
            id="adress"
            placeholder="Enter Address"
            className="form-control form-control-lg"
            value={adress}
            onChange={(e) => setAdress(e.target.value)}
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
 {/* thius for commite for commit */}

        <button
          type="submit"
          className="btn btn-success w-100 btn-lg rounded-3 mt-2"
        >
          Create User
        </button>

      </form>
    </div>
  </div>
);



}

export default CreateUser;
