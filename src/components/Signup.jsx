import React from "react";
import { useNavigate } from "react-router-dom";
import '../components/signup.css';

function Signup() {
  const handleClick = () => {
    alert("Account Created Successfully");
  };
  const navigate = useNavigate();

  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <>
      <div className="signup">SignUp</div>
      <form>
        <div className="row mb-3">
          <label htmlFor="inputText" className="col-sm-2 col-form-label">
            First_Name
          </label>
          <div className="col-sm-10">
            <input type="text" className="firstname" id="inputText" />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputText" className="col-sm-2 col-form-label">
            Last_Name
          </label>
          <div className="col-sm-10">
            <input type="text" className="lastname" id="inputText" />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputText" className="col-sm-2 col-form-label">
            User_Name
          </label>
          <div className="col-sm-10">
            <input type="text" className="username" id="inputText" />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputEmail3" className="col-sm-2 col-form-label">
            Email
          </label>
          <div className="col-sm-10">
            <input type="email" className="email" id="inputEmail3" />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="inputPassword3" className="col-sm-2 col-form-label">
            Password
          </label>
          <div className="col-sm-10">
            <input type="password" className="password" id="inputPassword3" />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-sm-10 offset-sm-2"></div>
        </div>
        <button type="button" onClick={handleClick} className="btn btn-success">
          Sign Up
        </button>
        <div className="allready">
          Already have an account?
          <button type="button" onClick={goToLogin} className="btn btn-link">
            Sign in
          </button>
        </div>
      </form>
    </>
  );
}

export default Signup;