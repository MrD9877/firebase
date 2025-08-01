"use client";
import React, { useEffect, useState } from "react";
import { addArray, getData, mergeData, setData, updateData, getCount, doTransactionMultiple, toggleKill, transactionFn } from "./utility/firestore";
import { collection, getFirestore, onSnapshot, query, where } from "firebase/firestore";
import { app } from "./utility/firebase";

export default function MainPage() {
  const [inputDataPopulation, setInputDataPopulation] = useState<string>();
  const [inputDataPercapita, setInputDataPercapita] = useState<number>();

  const init = async () => {
    const db = getFirestore(app);
    const q = query(collection(db, "cities"), where("state", "==", "Auvergne-Rhône-Alpes"));
    const unsub = onSnapshot(q, (sanpShot) => {
      const source = sanpShot.metadata.hasPendingWrites ? "Local" : "Server";
      console.log("changes", sanpShot.docChanges());
      sanpShot.forEach((doc) => {
        console.log(source, " data: ", doc.data(), "meta", doc.metadata);
      });
    });
    console.log({ unsub });
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <div className="flex flex-col gap-4 items-center my-4">
      <input type="text" className="px-2 border border-black" placeholder="population" value={inputDataPopulation || ""} onChange={(e) => setInputDataPopulation(e.target.value)} />
      <input type="number" className="px-2 border border-black" placeholder="per capita" value={inputDataPercapita || ""} onChange={(e) => setInputDataPercapita(Number(e.target.value))} />
      <button onClick={transactionFn} className="p-4 bg-black text-white rounded-2xl">
        set Array
      </button>
      <button onClick={setData} className="p-4 bg-black text-white rounded-2xl">
        set Data
      </button>
      <button onClick={mergeData} className="p-4 bg-black text-white rounded-2xl">
        Merge Data
      </button>
      <button onClick={() => updateData(inputDataPopulation)} className="p-4 bg-black text-white rounded-2xl">
        Update Data
      </button>
      <button onClick={getData} className="p-4 bg-black text-white rounded-2xl">
        Get Data
      </button>
      <button onClick={getData} className="p-4 bg-black text-white rounded-2xl">
        Get Data
      </button>
      <button onClick={getCount} className="p-4 bg-black text-white rounded-2xl">
        Get Count
      </button>
      <button className="p-4 bg-black text-white rounded-2xl" onClick={() => doTransactionMultiple(80)}>
        Do transaction
      </button>
      <button className="p-4 bg-black text-white rounded-2xl" onClick={toggleKill}>
        toggle Kill
      </button>
      {/* <button onClick={() => queryData(inputDataPopulation, inputDataPercapita)} className="p-4 bg-black text-white rounded-2xl">
        Get Query
      </button> */}
    </div>
  );
}
