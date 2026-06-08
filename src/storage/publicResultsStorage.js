import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/firebaseClient.js";

const resultsCollection = "results";
const publicResultsLimit = 10;

export async function readPublicResults() {
  const resultsQuery = query(
    collection(db, resultsCollection),
    orderBy("score", "desc"),
    limit(publicResultsLimit),
  );
  const snapshot = await getDocs(resultsQuery);

  return snapshot.docs.map((document) => {
    const data = document.data();

    return {
      id: document.id,
      name: data.name,
      difficulty: data.difficulty,
      correctAnswers: data.correctAnswers,
      score: data.score,
      createdAt: data.createdAt?.toDate?.().toISOString() ?? "",
    };
  });
}

export async function savePublicResult(result) {
  const document = await addDoc(collection(db, resultsCollection), {
    name: result.name,
    difficulty: result.difficulty,
    correctAnswers: result.correctAnswers,
    score: result.score,
    createdAt: serverTimestamp(),
  });

  return document.id;
}
