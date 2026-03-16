function Signup() {
  return (
    <div>
      <h2>Create your PopX account</h2>

      <input type="text" placeholder="Full Name" /><br/><br/>
      <input type="text" placeholder="Phone Number" /><br/><br/>
      <input type="email" placeholder="Email Address" /><br/><br/>
      <input type="password" placeholder="Password" /><br/><br/>
      <input type="text" placeholder="Company Name" /><br/><br/>

      <p>Are you an Agency?</p>

      <input type="radio" name="agency"/> Yes
      <input type="radio" name="agency"/> No

      <br/><br/>

      <button>Create Account</button>

    </div>
  );
}

export default Signup;