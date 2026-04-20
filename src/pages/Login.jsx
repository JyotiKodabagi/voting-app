import { useState } from "react";
import { auth, provider } from "../firebase";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    setUser(userCred.user);
  };

  const handleLogin = async () => {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    setUser(userCred.user);
  };

  const handleGoogle = async () => {
    const result = await signInWithPopup(auth, provider);
    setUser(result.user);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Login / Register</h2>

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleRegister}>Register</button>
      <button onClick={handleLogin}>Login</button>

      <br /><br />

      <button onClick={handleGoogle}>Google Login</button>
    </div>
  );
}

export default Login;