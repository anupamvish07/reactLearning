import React, { useEffect, useState } from "react";
import axios from "axios";
import baseurl from "../api/baseurl";
import { Link } from "react-router-dom";

const GetAllStudents = () => {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get(baseurl)
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const deleteStudent = (id) => {
    axios.delete(baseurl + "/" + id).then(
      () => {
        alert("Student deleted");

        setStudents(students.filter((s) => s.id !== id));
      },
      (error) => {
        console.log(error);
      }
    );
  };

  return (
    <div>

      <h2>Students List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Stand</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.gender}</td>
              <td>{s.stand}</td>

              <td>

                <button onClick={() => deleteStudent(s.id)}>
                  Delete
                </button>

                <Link to={`/update-student/${s.id}`}>
                  <button>Update</button>
                </Link>

              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
};

export default GetAllStudents;