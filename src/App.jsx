import { useState } from "react";
import Login from "./pages/Login";
import Vote from "./pages/Vote";
import Admin from "./pages/Admin";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <>
          <h1>🗳️ Voting App</h1>

          <p>Welcome: {user.email}</p>

          <Vote user={user} />

          <hr style={{ margin: "30px" }} />

          <Admin />
        </>
      )}
    </div>
  );
}

export default App;