import connectDB from "../../../../lib/mongoose";
import user from "../../../../models/user";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*", // allow all origins
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// Handle preflight requests
export async function OPTIONS(req) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// UPDATE user
export async function PUT(req, { params }) {
  await connectDB();
  const { id } = params;
  const { name, age } = await req.json();
  const updated = await user.findByIdAndUpdate(id, { name, age }, { new: true });

  return new Response(JSON.stringify(updated), {
    status: 200,
    headers: corsHeaders,
  });
}

// DELETE user
export async function DELETE(req, { params }) {
  await connectDB();
  const { id } = params;
  await user.findByIdAndDelete(id);

  return new Response(JSON.stringify({ message: "Deleted" }), {
    status: 200,
    headers: corsHeaders,
  });
}
