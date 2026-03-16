function Login() {
  return (
    <div style={{textAlign:"center",marginTop:"150px"}}>
      <h2>Signin to your PopX account</h2>

      <input type="email" placeholder="Email Address" /><br/><br/>
      <input type="password" placeholder="Password" /><br/><br/>

      <button style={{
        background:"#6C63FF",
        color:"white",
        padding:"10px",
        width:"200px",
        border:"none"
      }}>
        Login
      </button>

    </div>
  );
}

export default Login;