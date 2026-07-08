import { useState } from "react";
import "./App.css";

function App() {
  const [phone, setPhone] = useState("");
  const showAlert = (e) => {
  e.preventDefault();

  let newErrors = {};

  // Email validation
  if (!email.endsWith("@gmail.com")) {
    newErrors.email = "Please enter a valid Gmail address";
  }

if (phone.length !== 10) {
  newErrors.phone = "Enter 10 digit valid phone number";
}
  // Password match validation
  if (password !== confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  // Empty field validation
  if (email.trim() === "") {
    newErrors.email = "Please fill this field";
  }

  if (password.trim() === "") {
    newErrors.password = "Please fill this field";
  }

  if (confirmPassword.trim() === "") {
    newErrors.confirmPassword = "Please fill this field";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
    alert("Form Submitted Successfully!");
  }
};
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [errors, setErrors] = useState({});
  return (
  
    <div className="App h-full flex items-center justify-center bg-gray-100">
  <form className="border-2 m-5 w-1/2 p-8 h-9/10 border-none rounded-lg bg-white">
      <h1 className="font-serif flex justify-center text-4xl font-bold my-5">College Admission Form</h1>

    {/* <label>Username</label> */}
     <label className="block mx-6 mb-2 font-medium font-serif text-lg">
    Name
  </label>
    <input
      type="text"
      placeholder="First Name"
      className="p-2 w-1/2 focus:border-sky-500 focus:outline-none m-6 border-b-2 border-black rounded placeholder-black "
    />
    <input
      type="text"
      placeholder="Last Name"
      className="p-2 w-2/5 focus:border-sky-500  focus:outline-none border-b-2 border-black rounded placeholder-black "
    />

    {/* <label>Password</label> */}
     <label className="block m-6 mb-2 font-medium font-serif text-lg">
    Email Id
  </label>
  <input
  type="email"
  placeholder="Email Id"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="p-2 w-3/4 m-6 focus:border-sky-500 focus:outline-none border-b-2 border-black rounded placeholder-black"
/>

{errors.email && (
  <p className="text-red-500 ml-6 text-sm">
    {errors.email}
  </p>
)}
   
    <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="p-2 m-6 focus:border-sky-500 focus:outline-none border-b-2 border-black rounded placeholder-black"
/>

{errors.password && (
  <p className="text-red-500 ml-6 text-sm">
    {errors.password}
  </p>
)}
    
    <input
  type="password"
  placeholder="Confirm Password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  className="p-2 m-6 focus:border-sky-500 focus:outline-none border-b-2 border-black rounded placeholder-black"
/>

{errors.confirmPassword && (
  <p className="text-red-500 ml-6 text-sm">
    {errors.confirmPassword}
  </p>
)}
      <label className="block m-6 mb-2 font-medium font-serif text-lg">
    Phone No.
  </label>
    
    <input
  type="tel"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  placeholder="Phone Number"
  className="p-2 w-2/3 m-6 focus:border-sky-500 focus:outline-none border-b-2 border-black rounded placeholder-black"
/>
    {errors.phone && (
  <p className="text-red-500 ml-6 text-sm">
    {errors.phone}
  </p>
)}
      
  <label className="block m-6 mb-2 font-serif text-lg font-medium text-black">
  Date Of Birth
</label>

    <input
      type="date"
      placeholder="Date of Birth"
      className="p-2 m-6 focus:border-sky-500 focus:outline-none border-b-2 border-black rounded placeholder-black "
    />
    <label className="block m-6 mb-2 font-medium font-serif text-lg">
    Select Your Gender
  </label>
  <label className="flex mx-6 items-center gap-2">
      <input type="radio" name="gender" value="male" />
      Male
    </label>

    <label className="flex mx-6 items-center gap-2">
      <input type="radio" name="gender" value="female" />
      Female
    </label>

    <label className="flex mx-6 items-center gap-2">
      <input type="radio" name="gender" value="other" />
      Other
    </label>
   <label className="block m-6 mb-2 font-medium font-serif text-lg">
    Select Your Course
  </label>

  <select className="w-full focus:border-sky-500 focus:outline-none mx-6 border-b-2 border-black outline-none p-2 bg-transparent">
    <option value="">Choose a Course</option>
    <option value="B.A">B.A</option>
    <option value="B.SC">B.Sc</option>
    <option value="B.Com">B.Com</option>
    <option value="BCA">BCA</option>
  </select>
    <button onClick={showAlert} className="m-6 mx-16 bg-blue-700 px-48 py-3 text-white rounded hover:bg-blue-800">
      Submit
    </button>
    
  </form>

</div>
  );
}

export default App;
