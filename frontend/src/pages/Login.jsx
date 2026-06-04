import { useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password
                }
            )
            localStorage.setItem("token",res.data.token)
            alert("Login successful")
            navigate("/profile");
        } catch (error) {
            alert("Login Failed",error);
        }
    }
  return (
    <> 
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input 
                type="text"
                placeholder="Enter Your Email"
                onChange={(e)=>setEmail(e.target.value)}
            />

            <input 
                type="text"
                placeholder="Enter Your Password"
                onChange={(e)=>setPassword(e.target.value)}
            />

            <button type="submit">Login</button>
        </form>
    </>
  )
}

export default Login