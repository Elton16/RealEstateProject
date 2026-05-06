import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Properties from "./Pages/Properties";
import Register from "./Pages/Register";
import MyProperties from "./Pages/MyProperties";
import Addproperty from "./Pages/Addproperty";
import Dashboard from "./Pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/myproperties" element={<MyProperties />} />
      <Route path="/addproperties" element={<Addproperty />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
