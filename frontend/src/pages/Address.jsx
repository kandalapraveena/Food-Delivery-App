import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function Address(){

  const navigate = useNavigate();
  const location = useLocation();
  const total = location.state?.total || 0;

  const [showForm,setShowForm] = useState(false);

  const [form,setForm] = useState({
    house:"",
    street:"",
    area:""
  });

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit = ()=>{
    if(!form.house || !form.street || !form.area){
      alert("Please fill all fields");
      return;
    }

    navigate("/map",{state:{total, address:form}});
  };

  return(

    <div className="addressPage">

      <h2>Select Delivery Address</h2>

      <div className="addressContainer">

        {/* HOME */}
        <div className="addressCard">
          <h3>🏠 Home</h3>
          <p>Boyanapalli, Andhra Pradesh</p>

          <button
            onClick={()=>navigate("/map",{state:{total}})}
          >
            Deliver Here
          </button>
        </div>

        {/* ADD NEW */}
        <div className="addressCard">
          <h3>➕ Add New Address</h3>

          <button onClick={()=>setShowForm(true)}>
            Add New
          </button>
        </div>

      </div>

      {/* FORM */}
      {showForm && (
        <div className="formBox">

          <input
            type="text"
            name="house"
            placeholder="House No"
            onChange={handleChange}
          />

          <input
            type="text"
            name="street"
            placeholder="Street"
            onChange={handleChange}
          />

          <input
            type="text"
            name="area"
            placeholder="Area / Landmark"
            onChange={handleChange}
          />

          <button onClick={handleSubmit}>
            Confirm Address
          </button>

        </div>
      )}

    </div>
  );
}

export default Address;