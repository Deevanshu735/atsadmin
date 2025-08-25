import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Pages/Sidebar";  // Sidebar that contains Offcanvas
import Dashboard from "./Components/Pages/Dashboard";  // Dashboard which includes Navbar
import EditForm from "./Components/Pages/EditFrom";
import Position from "./Components/Pages/Position";

function App() {

  return (
    <BrowserRouter future={{ v7_startTransition: true }}>
      <Routes >
        {/* Pass show, handleShow and handleClose to Sidebar and Dashboard */}
        <Route
          exact
          path="/"
          element={<Sidebar />}
        />
        <Route
          exact
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route exact path="/e" element={<EditForm />} />
        <Route exact path="/p" element={<Position />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;