import React, { useState } from "react";

function FormReg() {

  const [username, setUsername] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    contact: ""
  });

  const handleInput = (e) => {
    const { name, value } = e.target;

    setUsername((prev) => ({...prev,[name]: value})
  );
  };

  const handleForm = (event) => {
    event.preventDefault();
    console.log(username);
  };

  return (
    <>
      <div className="Form">
     <h1>Sign Up</h1>
     <form onSubmit={handleForm}>
      <label>First Name:</label>
       <input type="text"
       name="firstName"
      value={username.firstName}
     placeholder="Enter name"
    onChange={handleInput}
    />
    <label>Last Name:</label>
    <input
     type="text"
     name="lastName"
     value={username.lastName}
    placeholder="Enter name"
    onChange={handleInput}
    />
  <label>Email:</label>
  <input
   type="email"
   name="email"
  value={username.email}
   placeholder="Enter email"
  onChange={handleInput}
 />
 <label>Password:</label>
   <input
  type="password"
  name="password"
  value={username.password}
  placeholder="Enter password"
 onChange={handleInput}
 />
 <label>Contact:</label>
 <input type="tel"
   name="contact"
   value={username.contact}
   placeholder="Enter your contact"
  onChange={handleInput}
  />
  <section>
   <p>  My self <span> {username.firstName}</span>.  
    My Email address is <span> {username.email}</span>.  
    My Phone number is <span> {username.contact}</span>
    </p>
  </section>

 <button type="submit">Sign UP</button>
    </form>
  </div>
  </>
  );
}

export default FormReg;
