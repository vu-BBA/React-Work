import {useState} from  "react";
function SignForm(){
  const [user, setUser]= useState({
    email:"",
    password:""
  })
  const handleChange=(e)=>{
    const{name, value}=e.target;
    setUser((perv)=>({
      ...perv, [name]:value
    }));
  };
   const handleSubmit = (e) => {
    e.preventDefault(); // Stop page refresh

    console.log("Email:", user.email);
    console.log("Password:", user.password);

    alert("Sign In Successful!");
  };
  return(
    <>
    <form className="signForm" onSubmit={handleSubmit}>
    <h1>Sign In</h1>
    <label>Email</label>
    <input type="email" 
    placeholder="Enter Email"
    value ={user.email}
    name="email"
    onChange={handleChange}
    required 
    />
    <label>Password</label>
    <input type="password" placeholder="Enter Password"
    value= {user.password}
    name="password"
    onChange={handleChange}
    required
    />
    <button type ="submit">Sign in</button>
    </form>
    </>
  );
}
export default SignForm