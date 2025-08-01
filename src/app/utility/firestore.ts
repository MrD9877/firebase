"use client";
import { doc, setDoc, getFirestore, addDoc, collection, updateDoc, getDoc, query, where, getDocs, getAggregateFromServer, average, runTransaction, orderBy, limit, startAfter, QueryDocumentSnapshot, DocumentData, Query, disableNetwork, enableNetwork, arrayUnion } from "firebase/firestore";
import { app } from "./firebase";

export type DB_DATA = (typeof dataArr)[0];

const dataArr = [
  { name: "New York", country: "USA", state: "New York", population: 8419600, perCapitaIncome: 85000 },
  { name: "Los Angeles", country: "USA", state: "California", population: 3980400, perCapitaIncome: 76000 },
  { name: "Toronto", country: "Canada", state: "Ontario", population: 2731571, perCapitaIncome: 58000 },
  { name: "Vancouver", country: "Canada", state: "British Columbia", population: 631486, perCapitaIncome: 55000 },
  { name: "London", country: "United Kingdom", state: "England", population: 8982000, perCapitaIncome: 62000 },
  { name: "Manchester", country: "United Kingdom", state: "England", population: 553230, perCapitaIncome: 47000 },
  { name: "Berlin", country: "Germany", state: "Berlin", population: 3769000, perCapitaIncome: 52000 },
  { name: "Munich", country: "Germany", state: "Bavaria", population: 1472000, perCapitaIncome: 61000 },
  { name: "Paris", country: "France", state: "Île-de-France", population: 2148000, perCapitaIncome: 57000 },
  { name: "Lyon", country: "France", state: "Auvergne-Rhône-Alpes", population: 518635, perCapitaIncome: 49000 },
  { name: "Tokyo", country: "Japan", state: "Tokyo Prefecture", population: 13929000, perCapitaIncome: 62000 },
  { name: "Osaka", country: "Japan", state: "Osaka Prefecture", population: 2715000, perCapitaIncome: 55000 },
  { name: "Sydney", country: "Australia", state: "New South Wales", population: 5312000, perCapitaIncome: 64000 },
  { name: "Melbourne", country: "Australia", state: "Victoria", population: 5078000, perCapitaIncome: 63000 },
  { name: "Dubai", country: "UAE", state: "Dubai Emirate", population: 3331400, perCapitaIncome: 44000 },
];
const db = getFirestore(app);

export async function setData() {
  const setDocres = await setDoc(doc(db, "user", "dhuruv"), {
    name: "dhuruv",
    lastname: "bansal",
    gold: 100,
    items: ["sword", "shild", "stick"],
  });
  console.log(setDocres);
}

export async function mergeData() {
  const cityRef = doc(db, "collection", "doc");
  await setDoc(cityRef, { capital: true }, { merge: true });
}

export async function addData(data: DB_DATA) {
  const res = await addDoc(collection(db, "cities"), {
    ...data,
  });
  console.log(res);
}

export async function updateData(data: string | undefined) {
  if (!data) return;
  const ref = doc(db, "user", "dhuruv");
  await updateDoc(ref, {
    name: "dhuruv",
    lastname: "bansal",
    gold: 100,
    items: ["sword", "shild", "stick"],
  });
}
export async function getData() {
  const ref = doc(db, "testing", "1");
  const data = (await getDoc(ref)).data();
  console.log(data);
}
export async function queryData(queryString1: number | undefined, queryString2: number | undefined) {
  if (!queryString1 || !queryString2) return;
  const q = query(collection(db, "cities"), where("perCapitaIncome", ">", queryString2));
  const data = await getDocs(q);
  data.forEach((item) => {
    console.log(item.data());
  });
}

export const addArray = async () => {
  dataArr.forEach((data) => addData(data));
};
export const getCount = async () => {
  const coll = collection(db, "cities");
  const q = query(coll, where("population", ">", 1000000));
  const snapshot = await getAggregateFromServer(q, {
    totalPopulation: average("population"),
  });
  console.log("count: ", snapshot.data().totalPopulation);
};

export const transactionFn = async () => {
  const ref = doc(db, "user", "dhuruv");
  try {
    await runTransaction(db, async (transaction) => {
      const oldData = await transaction.get(ref);
      if (!oldData.exists()) throw Error("no oldData");
      if (!(oldData.data().items as string[]).includes("sword")) {
        transaction.update(ref, { items: arrayUnion("sword") });
      }
    });
    console.log("transaction complete");
  } catch (err) {
    console.log(err);
  }
};
export const toggleKill = async () => {
  const ref = doc(db, "game", "player1");
  try {
    await runTransaction(db, async (transaction) => {
      const oldData = await transaction.get(ref);
      if (!oldData.exists()) throw Error("no oldData");
      const newKill: number = oldData.data().kills + 1;
      transaction.update(ref, { kills: newKill });
    });
    console.log("transaction complete");
  } catch (err) {
    console.log(err);
  }
};

export async function doTransactionMultiple(times: number) {
  for (let i = 0; i <= times; i++) {
    await transactionFn();
  }
}

export async function pagination(lastVisible: QueryDocumentSnapshot<DocumentData, DocumentData> | undefined, setLastVisible: React.Dispatch<React.SetStateAction<QueryDocumentSnapshot<DocumentData, DocumentData> | undefined>>) {
  await disableNetwork(db);
  // await enableNetwork(db);
  let q: Query<DocumentData, DocumentData> | undefined;
  if (lastVisible === undefined) q = query(collection(db, "cities"), orderBy("population"), limit(2));
  else q = query(collection(db, "cities"), orderBy("population"), startAfter(lastVisible), limit(2));
  const documentSnapshots = await getDocs(q);
  if (documentSnapshots.empty) {
    console.log("No more documents.");
    return null;
  }
  setLastVisible(documentSnapshots.docs[documentSnapshots.docs.length - 1]);
  return documentSnapshots;
}
