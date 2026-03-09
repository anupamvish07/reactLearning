import React, { useEffect, useState } from "react";
import axios from "axios";
import baseurl from "../api/baseurl";
import { useParams, useNavigate } from "react-router-dom";

const UpdateStudent = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    id: "",
    name: "",
    gender: "",
    stand: ""
  });

  // get student by id
  useEffect(() => {
    axios.get(`${baseurl}/${id}`).then(
      (response) => {
        setStudent(response.data);
      },
      (error) => {
        console.log(error);
      }
    );
  }, [id]);

  // handle input change
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  // update student
  const updateStudent = (e) => {
    e.preventDefault();

    axios.put(`${baseurl}/${id}`, student).then(
      (response) => {
        alert("Student Updated Successfully");
        navigate("/");
      },
      (error) => {
        console.log(error);
      }
    );
  };

  return (
    <div>

      <h2>Update Student</h2>

      <form onSubmit={updateStudent}>

        <div>
          <label>Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Gender</label>
          <br />
          <input
            type="text"
            name="gender"
            value={student.gender}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Stand</label>
          <br />
          <input
            type="number"
            name="stand"
            value={student.stand}
            onChange={handleChange}
          />
        </div>

        <br />

        <button type="submit">Update Student</button>

      </form>

    </div>
  );
};

export default UpdateStudent;