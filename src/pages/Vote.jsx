import { useState, useEffect } from "react";
import { doc, onSnapshot, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

// images
import jyoti from "../assets/Jyoti.jpeg";
import raghav from "../assets/Raghav.png";
import vivek from "../assets/Vivek.jpeg";

function Vote({ user }) {
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [c3, setC3] = useState(0);
  const [alreadyVoted, setAlreadyVoted] = useState(false);

  // ✅ LIVE DATA
  useEffect(() => {
    const ref = doc(db, "votes", "main");

    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setC1(d.Jyoti || 0);
        setC2(d.Raghav || 0);
        setC3(d.Vivek || 0);
      }
    });

    return () => unsub();
  }, []);

  // ✅ CHECK USER
  useEffect(() => {
    const check = async () => {
      if (!user) return;

      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) setAlreadyVoted(true);
    };

    check();
  }, [user]);

  // ✅ VOTE FUNCTION
  const vote = async (candidate) => {
    if (!user) {
      alert("Login first!");
      return;
    }

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      alert("You already voted!");
      setAlreadyVoted(true);
      return;
    }

    const voteRef = doc(db, "votes", "main");
    const voteSnap = await getDoc(voteRef);

    let count = voteSnap.data()[candidate] || 0;

    await setDoc(
      voteRef,
      { [candidate]: count + 1 },
      { merge: true }
    );

    await setDoc(userRef, {
      voted: true,
      candidate,
    });

    setAlreadyVoted(true);
  };

  const candidates = [
    { name: "Jyoti", img: jyoti, votes: c1 },
    { name: "Raghav", img: raghav, votes: c2 },
    { name: "Vivek", img: vivek, votes: c3 },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Vote Here</h2>

      {alreadyVoted && <p style={{ color: "red" }}>You already voted!</p>}

      <div style={{ display: "flex", justifyContent: "center", gap: "30px" }}>
        {candidates.map((c) => (
          <div key={c.name} style={{ border: "1px solid", padding: "20px" }}>
            <img
              src={c.img}
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
            />
            <h3>{c.name}</h3>
            <p>Votes: {c.votes}</p>

            <button
              onClick={() => vote(c.name)}
              disabled={alreadyVoted}
            >
              {alreadyVoted ? "VOTED" : "VOTE"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vote;