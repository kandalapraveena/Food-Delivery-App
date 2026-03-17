import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

  const nav = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const loginUser = async () => {

    const res = await fetch("http://localhost:5000/api/auth/login",{

      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },

      body:JSON.stringify({
        email,
        password
      })

    });

    const data = await res.json();

    alert(data.msg);

    if(data.msg === "Login success"){
      nav("/menu");
    }

  };

  return(

    <div className="authBox">

      <h2>Login</h2>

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

      <button onClick={loginUser}>
      Login
      </button>

      <p onClick={()=>nav("/")}>
      New user? Register
      </p>

    </div>

  );
}

export default Login;