"use client";
import { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import React, { useState } from "react";
import { DB_DATA, pagination } from "../utility/firestore";
const thStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "10px",
  backgroundColor: "#f0f0f0",
  textAlign: "left",
};

const tdStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "10px",
};

export default function TablePage() {
  const [lastVisible, setLastVisible] = useState<QueryDocumentSnapshot<DocumentData, DocumentData>>();
  const [dataArr, setDataArr] = useState<DB_DATA[]>();

  const handler = async () => {
    const data = await pagination(lastVisible, setLastVisible);
    if (!data) return alert("reached the end");
    const temp: DB_DATA[] = [];
    data.forEach((item) => {
      temp.push(item.data() as DB_DATA);
    });
    setDataArr((pre) => (pre ? [...pre, ...temp] : temp));
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handler} className="p-4 bg-black text-white rounded-2xl mx-auto my-4">
        GET DATA
      </button>
      <button
        onClick={() => {
          setDataArr(undefined);
          setLastVisible(undefined);
        }}
        className="p-4 bg-black text-white rounded-2xl mx-auto my-4"
      >
        clear table
      </button>
      <h2>City Data</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Country</th>
            <th style={thStyle}>State</th>
            <th style={thStyle}>Population</th>
            <th style={thStyle}>Per Capita Income ($)</th>
          </tr>
        </thead>
        <tbody>
          {dataArr &&
            dataArr.map((city, index) => (
              <tr key={index}>
                <td style={tdStyle}>{city.name}</td>
                <td style={tdStyle}>{city.country}</td>
                <td style={tdStyle}>{city.state}</td>
                <td style={tdStyle}>{city.population.toLocaleString()}</td>
                <td style={tdStyle}>{city.perCapitaIncome.toLocaleString()}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
