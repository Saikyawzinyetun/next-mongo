import Product from "@/models/product";
 
// CREATE  (POST /api/product) -> returns created product
export async function POST(req) {
  const body = await req.json();
  const created = await Product.create(body);
  return Response.json(created, { status: 201 });
}
 
// READ ALL  (GET /api/product) -> returns array
export async function GET() {
  const items = await Product.find().populate("category");
  return Response.json(items);
}
 
// REPLACE  (PUT /api/product)
// body: { _id: "...", updateData: {...full document fields...} }
// Overwrites the whole document with updateData
export async function PUT(req) {
  const { _id, updateData } = await req.json();
  if (!_id || !updateData) {
    return Response.json({ error: "Missing _id or updateData" }, { status: 400 });
  }
  const replaced = await Product.findByIdAndUpdate(
    _id,
    updateData,
    { new: true, overwrite: true, runValidators: true }
  );
  if (!replaced) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(replaced);
}
 
// MODIFY  (PATCH /api/product)
// body: { _id: "...", updateData: {...partial fields...} }
export async function PATCH(req) {
  const { _id, updateData } = await req.json();
  if (!_id || !updateData) {
    return Response.json({ error: "Missing _id or updateData" }, { status: 400 });
  }
  const updated = await Product.findByIdAndUpdate(
    _id,
    { $set: updateData },
    { new: true, runValidators: true }
  );
  if (!updated) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(updated);
}

