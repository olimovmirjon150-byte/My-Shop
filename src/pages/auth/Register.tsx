import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Role } from "../../types";
import axios from "axios";
import { BASE_URL } from "../../helpers";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const [visible, setVisible] = useState(false);

    const [fullName, setFullName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async () => {
        const userObj = {
            fullName,
            age: parseInt(age),
            email,
            password,
            role: Role.USER,
        };
        try {
            await axios.post(BASE_URL + "/users", userObj);
            navigate("/")
        } catch (error) {
            console.log(error);
        }
    };

  return (
    <div className="h-screen flex justify-center items-center">
        <div className="flex flex-column justify-center items-center w-25">
      <h2 className="font-serif dark:text-white!">Royxattan O'tish</h2>
      <h5 className="text-gray-400!">Yangi hisob yaratish</h5>
      <input 
      value={fullName}
      onChange={(e) => setFullName(e.target.value)}
      type="text" 
      className="form-control w-100 mt-4" 
      placeholder="fullname..." 
      />
      <input 
      value={age}
      onChange={(e) => setAge(e.target.value)}
      type="number" 
      className="form-control w-100 mt-2" 
      placeholder="age..." 
      />
      <input 
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      type="email" 
      className="form-control w-100 mt-2" 
      placeholder="email..." 
      />
      <div className="flex items-center relative w-100">
      <input 
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      type={visible ? "text" : "password"} 
      className="form-control mt-2" 
      placeholder="password..." 
      />
      {
        visible ? <FaEyeSlash 
      onClick={() => setVisible(false)}
      size={22} 
      className="absolute right-2 top-[60%] -translate-y-1/2 cursor-pointer" 
      />
       : <FaEye 
      onClick={() => setVisible(true)}
      size={22} 
      className="absolute right-2 top-[60%] -translate-y-1/2 cursor-pointer" 
      />
      }
      </div>
      <button onClick={handleRegister} className="btn btn-dark w-100 mt-2">Ro'yxatdan O'tish</button>
        </div>
    </div>
  )
};

export default Register;