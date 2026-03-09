import React, { useState } from "react";
import axios from "axios";
import baseurl from "../api/baseurl";

const GetStudentById = () => {

  const [id, setId] = useState("");
  const [student, setStudent] = useState(null);

  const getStudent = () => {
    axios.get(`${baseurl}/${id}`).then(
      (response) => {
        setStudent(response.data);
      },
      (error) => {
        console.log(error);
      }
    );
  };

  return (
    <div>

      <h2>Find Student By Id</h2>

      <input
        type="number"
        placeholder="Enter Student Id"
        onChange={(e) => setId(e.target.value)}
      />

      <button onClick={getStudent}>Search</button>

      {student && (
        <div>
          <h3>Student Details</h3>
          <p>ID: {student.id}</p>
          <p>Name: {student.name}</p>
          <p>Gender: {student.gender}</p>
          <p>Stand: {student.stand}</p>
        </div>
      )}

    </div>
  );
};

export default GetStudentById;