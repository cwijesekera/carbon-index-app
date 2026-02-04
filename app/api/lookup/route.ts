import { db } from "@/app/firebaseConfig";
import { addDoc, collection } from "firebase/firestore";
import { NextRequest } from "next/server";
import moment from "moment";
import { LookupItem } from "@/lib/types";

export async function POST(req: NextRequest) {
    const {date} = await req.json();
    console.log(req)
    try {
        const res = await fetch(
            `https://api.carbonintensity.org.uk/intensity/2026-02-04T11:00Z`,
            {cache: "no-store"}
        );

        if(!res.ok) {
        console.log("API Failed: Failed to fetch carbon index");
      } else {
        const data = await res.json();
        console.log(data)
        addLookupEntry({...data, date})
      }
    }
    catch {

    }

}

export async function addLookupEntry(data: LookupItem) {
    const docRef = await addDoc(collection(db, "lookup_history"), {
        ...data,
        score: getScore(data.intensity.index)
    })
};

export async function getScore(index: string) {
    switch (index) {
        case "very low":
            return 10;
        case "low":
            return 25;
        case "moderate":
            return 50;
        case "high":
            return 75;
        case "very hight":
            return 100;
        default:
            break;
    }
};