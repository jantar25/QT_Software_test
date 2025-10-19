import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import authService from "../../services/authService";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import IMAGES from "../../assets";
import { CONSTANTS } from "../../utils/Constants";
import Button from "../../components/Button/Button";

const Login = () => {
  const navigate = useNavigate() 
  const { width } = useWindowDimensions();
  const [loading, setLoading] = React.useState(false);
  const [inputs, setInputs] = React.useState({
    username: '',
    password: '',
  });

  const isAnyFieldEmpty = Object.values(inputs).some(value => value === '')

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    if(value.length <= 80) {
      setInputs({ ...inputs, [name]: value })
    }
  }

  const letsLogin = async () => {
    setLoading(true);


    try {
      if (inputs.username === 'admin' && inputs.password === 'admin') {
        authService.setToken('fake-token');
        navigate('/');
      } else {
        toast.error("Invalid username or password", {
          position: "top-center",
          duration: 3000,
          className: "danger",
        });
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "An error occurred during login";
      toast.error(errorMessage, {
        position: "top-center",
        duration: 3000,
        className: "danger",
      });
  
      console.error("Login error:", error);
    } finally {
      setLoading(false); // Ensure loading is stopped in all cases
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-dark-brand px-4">
      <div
        className="font-poppins flex flex-col justify-center items-center rounded-10 shadow-lg gap-10 bg-white min-h-fit py-10 rounded-md"
        style={{
          width:
            window.innerWidth <= 768
              ? width * 0.8
              : window.innerWidth > 1260
                ? width * 0.3
                : width * 0.4,
        }}
      >

        <div className="flex flex-col justify-center items-center gap-5">
          <img
            className="img"
            width="100px"
            src={IMAGES.rocket}
            alt="rocket-logo"
          />

          <span className="text-2xl font-bold pt-5"> {CONSTANTS.test}</span>
          <span className="text-2xl font-normal text-center">
            {CONSTANTS.appTitle}
          </span>
        </div>
        <div className="flex flex-col justify-center items-center gap-5 w-full">
          <span className="text-md font-semibold mb-1 text-center">
            {CONSTANTS.enterCode}
          </span>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            className="p-3 bg-slate-50 w-10/12 focus:outline-none focus:ring-1 rounded-5"
            value={inputs.username}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="p-3 bg-slate-50 w-10/12 focus:outline-none focus:ring-1 rounded-5"
            value={inputs.password}
            onChange={handleChange}
          />
          <Button
            isLoading={loading}
            loading={CONSTANTS.isLogging}
            disabled={isAnyFieldEmpty}
            title={CONSTANTS.login}
            width={window.innerWidth >= 768 ? 450 : 300}
            height={45}
            onClick={letsLogin}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
