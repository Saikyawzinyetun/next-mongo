"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { DataGrid } from "@mui/x-data-grid";

export default function CategoryPage() {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  // load categories from API
  async function loadCategories() {
    const res = await fetch("/api/category");
    const data = await res.json();
    setRows(
      data.map((c) => ({
        id: c._id,
        name: c.name,
        order: c.order,
      }))
    );
  }

  useEffect(() => {
    loadCategories();
  }, []);

  // create or update category
  async function onSubmit(form) {
    if (editing) {
      await fetch(`/api/category/${editing}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/category", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    reset();
    setEditing(null);
    loadCategories();
  }

  // delete category
  async function deleteCategory(id) {
    await fetch(`/api/category/${id}`, { method: "DELETE" });
    loadCategories();
  }

  const columns = [
    { field: "name", headerName: "Name", width: 200 },
    { field: "order", headerName: "Order", width: 100 },
    {
      field: "Action",
      headerName: "Action",
      width: 180,
      renderCell: (params) => (
        <div>
          <button
            onClick={() => {
              setEditing(params.row.id);
              reset({ name: params.row.name, order: params.row.order });
            }}
          >
            Edit
          </button>
          <button
            style={{ marginLeft: "0.5rem" }}
            onClick={() => deleteCategory(params.row.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <main className="p-6">
      <h1 className="text-xl font-bold mb-4">Manage Categories</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}
      >
        <input
          {...register("name", { required: true })}
          placeholder="Name"
          style={{ padding: "0.5rem" }}
        />
        <input
          {...register("order")}
          type="number"
          placeholder="Order"
          style={{ padding: "0.5rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          {editing ? "Update" : "Create"}
        </button>
      </form>

      <div style={{ height: 400, width: "100%" }}>
        <DataGrid rows={rows} columns={columns} pageSize={5} />
      </div>
    </main>
  );
}
