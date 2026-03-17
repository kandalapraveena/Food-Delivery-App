import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Address from "./pages/Address";
import Map from "./pages/Map";

<Map />   // used

function Navbar() {
  const navigate = useNavigate();

  return (
   <div className="navbar">
  <h2 className="logo">FoodApp</h2>

  <div className="navRight">
    <button onClick={() => navigate("/menu")}>Menu</button>
    <button onClick={() => navigate("/cart")}>Cart</button>
  </div>
</div>
  );
}

function App() {
  return (
    <Router>

      {/* ✅ NAVBAR HERE */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/address" element={<Address />} />
        <Route path="/map" element={<Map />} />
      </Routes>

    </Router>
  );
}

export default App;