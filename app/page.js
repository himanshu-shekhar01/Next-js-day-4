"use client"
import Image from "next/image";

export default function Home() {
  const handleClick = async () => {
    let data = {
      name: "Shekhar",
      age: 20,
      role: "Developer",
      city: "Delhi",
      country: "India",
    }

    let a = await fetch("/api/add", {
      method: "POST", headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data })
    })
    let res = await a.json()
    console.log(res)
  }
  return (
    <div>
      <h1 className="text-3xl font-bold underline text-center">Next js API routes</h1>
      <button onClick={handleClick} className="bg-blue-500 text-white p-2 rounded-md">Click me</button>
    </div>
  );
}


// we can make api like this also