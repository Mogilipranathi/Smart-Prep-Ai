import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebaseConfig"; // Import Firestore instance

async function fetchQuestionPapers() {
    const querySnapshot = await getDocs(collection(db, "questionPapers")); // <-- Use the actual collection name here
    querySnapshot.forEach((doc) => {
        console.log(doc.id, " => ", doc.data());
    });
}

// Call the function
fetchQuestionPapers();
