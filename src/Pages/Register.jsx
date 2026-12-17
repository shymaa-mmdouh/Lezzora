import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { register } from "../store/slices/authSlice";
import registerImg from "../assets/registerImg.png"
import { api } from "../../../../Project/E-commerce/src/api/api";
import "../styles/Register.css";

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const firstNameRef = useRef();
  const lastNameRef = useRef();
  const emailRef = useRef();
  const phoneRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const termsRef = useRef();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  async function handelSubmit(e) {
    e.preventDefault();

    const data = {
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      email: emailRef.current.value,
      phone: phoneRef.current.value,
      password: passwordRef.current.value,
    };

    if (data.password !== confirmPasswordRef.current.value) {
      toast.error("Passwords do not match");
      return;
    }

    if (!termsRef.current.checked) {
      toast.error("Please agree to the Terms of Service");
      return;
    }

    try {
      const response = await api.post("/users/add", data);
      const userData = response.data;

      dispatch(register(userData));
      toast.success(`Welcome ${userData.firstName} ${userData.lastName}`);
      navigate("/");
    } catch (error) {
      toast.error("Registration failed");
      console.log(error);
    }
  }

  return (
    <div className="reg">
      <div className="reg__card">
        {/* Image side */}
        <div className="reg__image">
          <img
            src={registerImg}
            alt="Plate of penne pasta with herbs"
          />
        </div>

        {/* Form side */}
        <div className="reg__form-side">
          <h1 className="reg__title">Sign up</h1>
          <p className="reg__sub">
            Let's get you all st up so you can access your personal account.
          </p>

          <form onSubmit={handelSubmit} className="reg__form">
            <div className="reg__row">
              <div className="reg__field">
                <label htmlFor="firstName">First Name</label>
                <input
                  required
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="john.doe@gmail.com"
                  ref={firstNameRef}
                />
              </div>
              <div className="reg__field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  required
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="john.doe@gmail.com"
                  ref={lastNameRef}
                />
              </div>
            </div>

            <div className="reg__row">
              <div className="reg__field">
                <label htmlFor="email">Email</label>
                <input
                  required
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john.doe@gmail.com"
                  ref={emailRef}
                />
              </div>
              <div className="reg__field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  required
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="john.doe@gmail.com"
                  ref={phoneRef}
                />
              </div>
            </div>

            <div className="reg__field">
              <label htmlFor="password">Password</label>
              <input
                required
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="••••••••••••"
                ref={passwordRef}
              />
              <button
                type="button"
                className="reg__eye"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? <FiEye /> : <FiEyeOff />}
              </button>
            </div>

            <div className="reg__field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                required
                type={showConfirm ? "text" : "password"}
                id="confirmPassword"
                placeholder="••••••••••••"
                ref={confirmPasswordRef}
              />
              <button
                type="button"
                className="reg__eye"
                aria-label={showConfirm ? "Hide password" : "Show password"}
                onClick={() => setShowConfirm((s) => !s)}
              >
                {showConfirm ? <FiEye /> : <FiEyeOff />}
              </button>
            </div>

            <div className="reg__check">
              <input type="checkbox" id="terms" ref={termsRef} />
              <label htmlFor="terms">
                I agree to all the <a href="#">Terms</a> and{" "}
                <a href="#">Privacy Policies</a>
              </label>
            </div>

            <button type="submit" className="reg__submit">
              Create account
            </button>

            <p className="reg__login">
              Already have an account? <Link to="/login">Login</Link>
            </p>

            <div className="reg__divider">
              <span>Or Sign up with</span>
            </div>

            <div className="reg__social">
              <button type="button" aria-label="Sign up with Facebook">
                <FaFacebook color="#1877f2" size={18} />
              </button>
              <button type="button" aria-label="Sign up with Google">
                <FcGoogle size={18} />
              </button>
              <button type="button" aria-label="Sign up with Apple">
                <FaApple size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}