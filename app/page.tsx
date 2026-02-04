"use client";
import { useEffect, useState } from "react";

export default function Home() {

  const [date, setDate] = useState<string>("");
const [historyList, sethistoryList] = useState();
  const getCarbonIndex = async () => {
    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({date})
      })

      if(!res.ok) {
        console.log("Failed to fetch carbon index");
      }
    } catch {

    }
  }

  const lookup = async () => {
    try {
      await getCarbonIndex();
    } catch {
      console.log("Failed to fetch carbon index");
    }
  }

useEffect(() => {
  const loadHistory = async () => {

  }
}, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>Carbon Intensity Index App</h1>
        <hr />

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        <button onClick={() => lookup()}>Look up</button>

        <hr />

        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Index</th>
              <th>score</th>
            </tr>
          </thead>
          <tbody>
          </tbody>
        </table>

      </main>
    </div>
  );
}
