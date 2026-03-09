import React from "react";
import { ListGroup } from "reactstrap";
import { Link } from "react-router-dom";
const Menus = () => {
  return (
    <ListGroup>
        <Link to="/"  >Home</Link>
        <Link to="/students">Students</Link>
        <Link to="/add-student">Add Student</Link>
        <Link to="/student-by-id">Find Student</Link>
        <Link to="/add-student">Add Student</Link>
    </ListGroup>
  );
}               
export default Menus;
    