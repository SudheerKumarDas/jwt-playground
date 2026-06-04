import { useState, useEffect } from "react"
import axios from "axios";

function Profile() {
  const [user,setUser]=useState("");
  useEffect(()=>{
      const fetchProfile = async () => {
        try {
              const token = localStorage.getItem("token");
              const res = await axios.get(
                "http://localhost:5000/api/auth/profile",
                {
                  headers:{
                    Authorization:`Bearer ${token}`
                  }
                }
              )
          setUser(res.data)
        } catch (error) {
          console.log("error:",error)
        }
      }
      fetchProfile();
  },[])
  return (
    <div>
      <h2>Profile Page</h2>
      { user && (
        <>
            <p>Username:{user.username}</p>
            <p>Email:{user.email}</p> 
        </>
      )
      }
    </div>
  )
}

export default Profile