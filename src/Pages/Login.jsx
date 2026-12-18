
import { useRef, useState } from "react";
import {
  Button,
  Container,
  Form,
  FormControl,
  FormLabel,
} from "react-bootstrap";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { api } from "../api/api";
import toast from "react-hot-toast";
import { login } from "../store/slices/authSlice";
import tacosImg from "../assets/login.png";
import "../styles/Login.css";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userNameRef = useRef(null);
  const passwordRef = useRef(null);

  const [showPassword, setShowPassword] = useState(false);

  async function handelSubmit(e) {
    e.preventDefault();

    const data = {
      username: userNameRef.current.value.trim(),
      password: passwordRef.current.value,
    };

    try {
      const response = await api.post("/user/login", data);

       const userData = {
      ...response.data,
      role: response.data.username === "emilys" ? "admin" : "user",
    };

      dispatch(login(userData));

      toast.success(
        `Welcome ${userData.firstName} ${userData.lastName}`
      );

       if (userData.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/");
    }
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(
        error.response?.data?.message || "Invalid Username or Password"
      );
    }
  }

  return (
    <Container className="login-page">
      <div className="login-left">
        <div className="login-box">
          <h1 className="login-title">
            Welcome Back <span>👋</span>
          </h1>

          <p className="login-sub">
            Today is a new day. It's your day. You shape it.
            <br />
            Sign in to start managing your projects.
          </p>

          <Form onSubmit={handelSubmit}>
            <FormLabel htmlFor="userName" className="login-label">
              User Name
            </FormLabel>

            <FormControl
              type="text"
              id="userName"
              name="username"
              placeholder="Enter Your Name"
              ref={userNameRef}
              className="login-input"
              required
            />

            <FormLabel htmlFor="password" className="login-label">
              Password
            </FormLabel>

            <div className="login-input-wrap">
              <FormControl
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                ref={passwordRef}
                placeholder="At least 8 characters"
                className="login-input"
                required
              />

              <button
                type="button"
                className="login-icon-right"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <div className="forgot">
              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <Button type="submit" className="btn-signin">
              Sign in
            </Button>
          </Form>

          <div className="or-divider">
            <span>Or</span>
          </div>

          <button type="button" className="btn-social">
            <FcGoogle size={20} />
            Sign in with Google
          </button>

          <button type="button" className="btn-social">
            <FaFacebook size={20} color="#1877f2" />
            Sign in with Facebook
          </button>

          <p className="signup-text">
            Don't you have an account?{" "}
            <Link to="/register">Sign up</Link>
          </p>
        </div>

       
      </div>

      <div className="login-right">
        <img src={tacosImg} alt="Tacos" />
      </div>
    </Container>
  );
}
