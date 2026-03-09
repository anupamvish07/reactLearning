import React, { useState } from "react";
import axios from "axios";
import baseurl from "../api/baseurl";

const AddStudent = () => {

  const [student, setStudent] = useState({
    name: "",
    gender: "",
    stand: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    axios.post(baseurl, student).then(
      (response) => {
        console.log(response);
        alert("Student Added Successfully");
      },
      (error) => {
        console.log(error);
      }
    );
  };

  return (
    <div>

      <h2>Add Student</h2>

      <form onSubmit={submitHandler}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="gender"
          placeholder="Enter Gender"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="stand"
          placeholder="Enter Class"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Add Student</button>

      </form>

    </div>
  );
};

export default AddStudent;