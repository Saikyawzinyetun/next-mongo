import Product from "@/models/product";

export async function GET(_req, { params }) {
  const product = await Product.findById(params.id).populate("category");
  if (!product) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(product);
}

export async function PUT(req, { params }) {
  const body = await req.json();
  const updated = await Product.findByIdAndUpdate(params.id, body, { new: true });
  if (!updated) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(updated);
}

export async function DELETE(_req, { params }) {
  const deleted = await Product.findByIdAndDelete(params.id);
  if (!deleted) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(deleted);
}
