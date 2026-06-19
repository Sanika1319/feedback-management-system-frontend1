import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../service/AuthService";

const LoginPage = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      await authService.login(
        user.email,
        user.password
      );

      setMessage("Login Successful");

      // Admin Login
      if (
        user.email.toLowerCase() ===
        "admin123@gmail.com"
      ) {
        navigate("/admin");
      }

      // User Login
      else {
        navigate("/dashboard");
      }

    } catch (error) {

      setMessage(
        error.response?.data ||
        "Invalid Email or Password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "#f4f6f9",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "400px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4 fw-bold">
          Login
        </h2>

        {message && (
          <div
            className={`alert ${
              message.includes("Successful")
                ? "alert-success"
                : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading
              ? "Logging In..."
              : "Login"}
          </button>

          <p className="text-center mt-3 mb-0">
            Don't have an account?

            <Link
              to="/register"
              className="ms-1 text-decoration-none"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;