import { db } from "../firebase";
import { doc, setDoc, getDoc,  collection, getDocs } from "firebase/firestore";

// ✅ Check if user has voted
export const hasVoted = async (userId) => {
  try {
    const userRef = doc(db, "users", userId);
    const snap = await getDoc(userRef);
    return snap.exists();
  } catch (error) {
    console.error("Error checking vote:", error);
    return false;
  }
};

// ✅ Add vote (one per user)
export const addVote = async (userId, candidate) => {
  try {
    if (await hasVoted(userId)) {
      alert("You already voted!");
      return false;
    }

    // Update main votes counter
    const voteRef = doc(db, "votes", "main");
    const voteSnap = await getDoc(voteRef);
    let count = (voteSnap.data()?.[candidate] || 0) + 1;

    await setDoc(voteRef, { [candidate]: count }, { merge: true });

    // Mark user as voted
    const userRef = doc(db, "users", userId);
    await setDoc(userRef, { voted: true, candidate }, { merge: true });

    return true;
  } catch (error) {
    console.error("Error adding vote:", error);
    throw error;
  }
};

// ✅ Live votes hook
// TODO: useLiveVotes moved to components as custom hook
// Will create VoteHooks.jsx or use in pages directly


// ✅ Get all user votes (for admin/debug)
export const getAllVotes = async () => {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    return snapshot.docs.map((doc) => doc.data());
  } catch (error) {
    console.error("Error getting votes:", error);
    return [];
  }
};

