import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = "https://localhost:5001/api/students";

function EditStudent() {
  const { telephone } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    dateOfBirth: "",
    email: "",
    telephone: ""
  });

  useEffect(() => {
    axios.get(`${API_URL}/${telephone}`).then((res) => {
      setStudent(res.data);
    });
  }, [telephone]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const updateStudent = async (e) => {
    e.preventDefault();
    await axios.put(`${API_URL}/${telephone}`, student);
    alert("Student Updated");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Student</h2>

      <form onSubmit={updateStudent}>
        <input name="name" value={student.name} onChange={handleChange} placeholder="Name" /><br /><br />
        <input type="date" name="dateOfBirth" value={student.dateOfBirth} onChange={handleChange} /><br /><br />
        <input name="email" value={student.email} onChange={handleChange} placeholder="Email" /><br /><br />
        <input name="telephone" value={student.telephone} disabled /><br /><br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditStudent;
