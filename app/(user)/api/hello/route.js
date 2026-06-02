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

// export async function GET(request) {
//   return new Response("Hello JS");
// }
