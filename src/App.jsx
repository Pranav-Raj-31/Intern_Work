import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import HeroPage from "./components/Student"; // ✅ student list
import Menu from "./components/Menu";         // ✅ create this later
import Useredit from "./components/Useredit";
import Student from "./components/Student";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<HeroPage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/useredit" element={<Useredit/>}/>
        <Route path="/student" element={<Student/>}/>
      </Routes>
    </Router>
  );
}

export default App;
