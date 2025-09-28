import Category from "@/models/category";
 
// CREATE
export async function POST(req) {
  const body = await req.json();
  const created = await Category.create(body);
  return Response.json(created, { status: 201 });
}
 
// READ ALL
export async function GET() {
  const items = await Category.find().sort({ order: 1, createdAt: -1 });
  return Response.json(items);
}
 
// REPLACE
export async function PUT(req) {
  const { _id, updateData } = await req.json();
  if (!_id || !updateData) {
    return Response.json({ error: "Missing _id or updateData" }, { status: 400 });
  }
  const replaced = await Category.findByIdAndUpdate(
    _id,
    updateData,
    { new: true, overwrite: true, runValidators: true }
  );
  if (!replaced) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(replaced);
}
 
// MODIFY
export async function PATCH(req) {
  const { _id, updateData } = await req.json();
  if (!_id || !updateData) {
    return Response.json({ error: "Missing _id or updateData" }, { status: 400 });
  }
  const updated = await Category.findByIdAndUpdate(
    _id,
    { $set: updateData },
    { new: true, runValidators: true }
  );
  if (!updated) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(updated);
}
 
 