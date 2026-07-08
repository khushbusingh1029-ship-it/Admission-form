import { useState } from "react";
import "./App.css";

function App() {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const showAlert = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (email.trim() === "") {
      newErrors.email = "Please fill this field";
    } else if (!email.endsWith("@gmail.com")) {
      newErrors.email = "Please enter a valid Gmail address";
    }

    if (password.trim() === "") {
      newErrors.password = "Please fill this field";
    }

    if (confirmPassword.trim() === "") {
      newErrors.confirmPassword = "Please fill this field";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (phone.length !== 10) {
      newErrors.phone = "Enter 10 digit valid phone number";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted Successfully!");
    }
  };

  return (
    <div className="app">
      <form className="form">
        <h1 className="title">College Admission Form</h1>

        <label className="label">Name</label>

        <input
          type="text"
          placeholder="First Name"
          className="half-input"
        />

        <input
          type="text"
          placeholder="Last Name"
          className="last-input"
        />

        <label className="label">Email Id</label>

        <input
          type="email"
          placeholder="Email Id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />

        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="small-input"
        />

        {errors.password && <p className="error">{errors.password}</p>}

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="small-input"
        />

        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}

        <label className="label">Phone No.</label>

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="phone-input"
        />

        {errors.phone && <p className="error">{errors.phone}</p>}

        <label className="label">Date Of Birth</label>

        <input type="date" className="small-input" />

        <label className="label">Select Your Gender</label>

        <label className="radio">
          <input type="radio" name="gender" />
          Male
        </label>

        <label className="radio">
          <input type="radio" name="gender" />
          Female
        </label>

        <label className="radio">
          <input type="radio" name="gender" />
          Other
        </label>

        <label className="label">Select Your Course</label>

        <select className="select">
          <option>Choose a Course</option>
          <option>B.A</option>
          <option>B.Sc</option>
          <option>B.Com</option>
          <option>BCA</option>
        </select>

        <button onClick={showAlert} className="btn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
