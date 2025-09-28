import Category from "@/models/category";
 
// READ SINGLE
export async function GET(_req, { params }) {
  const item = await Category.findById(params.id);
  if (!item) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(item);
}
 
// DELETE
export async function DELETE(_req, { params }) {
  const deleted = await Category.findByIdAndDelete(params.id);
  if (!deleted) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(deleted);
}
 ``