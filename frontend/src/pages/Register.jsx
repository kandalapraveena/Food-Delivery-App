import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const nav = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const registerUser = async () => {

    const res = await fetch("http://localhost:5000/api/auth/register",{

      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        name,
        email,
        password
      })

    });

    const data = await res.json();

    alert(data.msg);

    nav("/login");

  };

  return(

    <div className="authBox">

      <h2>Register</h2>

      <input
      type="text"
      placeholder="Name"
      onChange={(e)=>setName(e.target.value)}
      />

      <input
      type="email"
      placeholder="Email"
      onChange={(e)=>setEmail(e.target.value)}
      />

      <input
      type="password"
      placeholder="Password"
      onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={registerUser}>
      Register
      </button>

      <p onClick={()=>nav("/login")}>
      Already have account? Login
      </p>

    </div>

  );
}

export default Register;