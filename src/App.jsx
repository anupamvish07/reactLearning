import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Menus from './components/Menus';
import { Container, Row, Col } from "reactstrap";
import { Routes, Route } from "react-router-dom";
import GetAllStudents from './components/GetAllStudents'; 
import GetStudentById from './components/GetStudentById'; 
import AddStudent from "./components/AddStudent";
import UpdateStudent from './components/UpdateStudent';
import Header from './components/Header';
function App() {
  return (
    <Container fluid>
      <Header />
      <Row>
        <Col md="4">
          <h2>Menu here</h2>
          <Menus />
        </Col>

        <Col md="8">
          <Routes>
            <Route path="/" element={<h2>Home Page</h2>} />
            <Route path="/students" element={<GetAllStudents />} />
            <Route path="/student-by-id" element={<GetStudentById />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/update-student/:id" element={<UpdateStudent />} />
          </Routes>
        </Col>
      </Row>
    </Container>
  );
}

export default App;

