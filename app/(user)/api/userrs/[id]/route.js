import user from "@/config/db1";
import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  user.push({
    id: user.length + 1,
    ...body,
  });
  return NextResponse.json({
    message: "User Added",
    data: user,
  });
}

// import { NextResponse } from "next/server";

// export function GET(request) {
//   return NextResponse.json({ name: "Ayush", age: 22, city: "noida" });
// }

// import db from "@/config/db1";
// import { NextResponse } from "next/server";

// export async function GET(request, { params }) {
//   const { id } = await params;
//   const data = db;
//   if(id){
//   const userdata = db.filter((item) => item.id == Number(id));
//   return NextResponse.json(userdata);
//   }
//   return NextResponse.json(data)
// }
