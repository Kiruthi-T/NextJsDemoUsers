import connectDB from "../../../lib/mongoose";
import user from "../../../models/user";


// GET all todos
export async function GET() {
  await connectDB();
  const userDetails = await user.find();
  // console.log(userDetails);
  
  return new Response(JSON.stringify(userDetails), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*", // <-- allow all origins
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

// POST new todo
export async function POST(req) {
  await connectDB();
  const { name,age } = await req.json();
  const userDetails = await user.create({ name,age });
  return new Response(JSON.stringify(userDetails), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}