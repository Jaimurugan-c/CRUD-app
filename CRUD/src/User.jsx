import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'


const User = () => {
  const [users,setUsers] = useState([])
  useEffect(()=>{
    axios.get('http://localhost:3001')
    .then(result => setUsers(result.data))
    .catch(err =>console.log(err))
  },[])

  const handleDelete =(id)=>{
    axios.delete('http://localhost:3001/deleteUser/'+id)
    .then(res => {console.log(res)
      window.location.reload()
    })
    .catch(err=>console.log(err))
  }
  return (
  <div className="d-flex vh-100 justify-content-center align-items-center bg-light">
    <div className="container">
      <div
        className="row justify-content-center"
      >
        <div
          className="col-12 col-md-10 bg-white rounded-4 p-4 shadow"
        >
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold text-primary m-0">Contact Book</h3>
            <Link to="/create" className="btn btn-primary">
              + Add User
            </Link>
          </div>

          <table className="table table-hover text-center align-middle">
            <thead className="table-primary">
              <tr>
                <th className="fw-semibold">Name</th>
                <th className="fw-semibold">Email</th>
                <th className="fw-semibold">Age</th>
                <th className="fw-semibold">Address</th>
                <th className="fw-semibold">Gender</th>
                <th className="fw-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id}>
                    <td className="text-capitalize">{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                    <td>{user.adress}</td>
                    <td className="text-capitalize">{user.gender}</td>
                    <td>
                      <div className="d-flex justify-content-center gap-2">
                        <Link
                          to={`/update/${user._id}`}
                          className="btn btn-outline-warning btn-sm"
                        >
                          Edit
                        </Link>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(user._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-muted py-4">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

}

export default User
