import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

function Admin() {
  const [data, setData] = useState({});

  useEffect(() => {
    const ref = doc(db, "votes", "main");

    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        setData(snap.data());
      }
    });

    return () => unsub();
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Admin Panel</h2>

      <p>Jyoti: {data.Jyoti || 0}</p>
      <p>Raghav: {data.Raghav || 0}</p>
      <p>Vivek: {data.Vivek || 0}</p>
    </div>
  );
}

export default Admin;