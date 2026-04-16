import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { BASE_URL } from "../../helpers";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {

    const [visible, setVisible] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const { data } = await axios.get(`${BASE_URL}/users?email=${email}`);
            if (data.length === 0) {
                toast.error("Bunaqa email topilmadi! Iltimos ro'yxatdan O'ting");
                return;
            }
            if (data[0].password === password) {
                localStorage.setItem("token", data[0].id);
                navigate(data[0].role === "admin" ? "/admin" : "/");
            } else {
                toast.error("Parolingiz xato!");
                return;
            }
        } catch (error) {
            console.log(error);
        }
    };

  return (
    <div className="h-screen flex justify-center items-center">
        <div className="flex flex-column justify-center items-center w-25">
      <h2 className="font-serif dark:text-white!">Kirish</h2>
      <h6 className="text-gray-400!">My Shop hisobingizga kirish</h6>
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
      <button onClick={handleLogin} className="btn btn-dark w-100 mt-2">Kirish</button>
        </div>
    </div>
  )
};

export default Login;