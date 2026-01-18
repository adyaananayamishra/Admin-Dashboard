import React from "react";
import { Routes, Route } from "react-router-dom"; // no BrowserRouter here
import SideBar from "./components/SideBar";
import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Orders from "./pages/Orders";
import Setting from "./pages/Setting";

function App() {
  return (
    <>
         <NavBar />
    <div className="flex h-screen">
      <SideBar />

 
      <div className="flex-1 p-6 overflow-auto">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/settings" element={<Setting />} />
        </Routes>
      </div>
    </div>
    </>
  );
}

export default App;
