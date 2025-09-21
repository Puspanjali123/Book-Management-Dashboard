import React, { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchBooks, createBook, updateBook, deleteBook } from "../api/books";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";
import { toast } from "react-toastify";

export default function Dashboard() {
  const qc = useQueryClient();
  const {
    data: books = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["books"],
    queryFn: fetchBooks,
    staleTime: 1000 * 60,
  });

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [openForm, setOpenForm] = useState(false);

  const genres = useMemo(() => {
    const gs = new Set(books.map((b) => b.genre).filter(Boolean));
    return ["All", ...Array.from(gs)];
  }, [books]);

  const filtered = books.filter((b) => {
    const s = search.toLowerCase();
    if (
      s &&
      !(
        b.title?.toLowerCase().includes(s) ||
        b.author?.toLowerCase().includes(s)
      )
    )
      return false;
    if (genre !== "All" && b.genre !== genre) return false;
    if (status !== "All" && b.status !== status) return false;
    return true;
  });

  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  async function handleCreate(data) {
    try {
      await createBook(data);
      qc.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book added");
      setOpenForm(false);
    } catch (e) {
      toast.error("Failed to add book");
    }
  }

  async function handleUpdate(id, data) {
    try {
      await updateBook(id, data);
      qc.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book updated");
      setEditing(null);
      setOpenForm(false);
    } catch (e) {
      toast.error("Failed to update book");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteBook(id);
      qc.invalidateQueries({ queryKey: ["books"] });
      toast.success("Book deleted");
    } catch (e) {
      toast.error("Failed to delete book");
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Books</h1>
        <button
          onClick={() => {
            setEditing(null);
            setOpenForm(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold"
        >
          Add Book
        </button>
      </div>

      <div className=" p-4 rounded  mb-4">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            className="border p-2 rounded flex-1 border-gray-400 text-gray-700"
            placeholder="Search by title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="border p-2 rounded border-gray-400 text-gray-700"
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-2 rounded border-gray-400 text-gray-700"
          >
            <option>All</option>
            <option>Available</option>
            <option>Issued</option>
          </select>
        </div>
      </div>

      <BookTable
        books={pageData}
        isLoading={isLoading}
        onEdit={(b) => {
          setEditing(b);
          setOpenForm(true);
        }}
        onDelete={handleDelete}
      />

      <div className="flex justify-between items-center mt-4">
        <div className="border border-gray-300 bg-blue-200 p-2 rounded-md text-gray-800 font-semibold ">
          Showing {filtered.length} results
        </div>
        <div className="flex gap-2 items-center">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-2 border rounded-md bg-blue-600 text-white font-semibold"
          >
            Prev
          </button>
          <div className="font-semibold ">
            Page {page} / {totalPages}
          </div>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-2 border rounded-md bg-blue-600 text-white font-semibold"
          >
            Next
          </button>
        </div>
      </div>

      {openForm && (
        <BookForm
          initialData={editing}
          onClose={() => setOpenForm(false)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
}
