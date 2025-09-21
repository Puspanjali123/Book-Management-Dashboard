import React from "react";

export default function BookTable({ books, isLoading, onEdit, onDelete }) {
  if (isLoading)
    return <div className="p-6 bg-white rounded shadow">Loading books...</div>;
  if (!books.length)
    return <div className="p-6 bg-white rounded shadow">No books</div>;

  return (
    <div className=" rounded-md overflow-auto p-4">
      <table className="min-w-full divide-y ">
        <thead className="bg-gray-100 border-md ">
          <tr>
            <th className="p-3 ">Title</th>
            <th className="p-3 ">Author</th>
            <th className="p-3 ">Genre</th>
            <th className="p-3 ">Published</th>
            <th className="p-3 ">Status</th>
            <th className="p-3 ">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr
              key={b._id || b.id}
              className="border-gray-500  font-semibold text-gray-500"
            >
              <td className="p-3 bg-amber-50">{b.title}</td>
              <td className="p-3">{b.author}</td>
              <td className="p-3">{b.genre}</td>
              <td className="p-3">{b.publishedYear}</td>
              <td className="p-3">{b.status}</td>
              <td className="p-3">
                <button
                  onClick={() => onEdit(b)}
                  className="mr-2 px-2 py-1 border rounded-md text-white bg-green-500 font-semibold"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Delete this book?"))
                      onDelete(b._id || b.id);
                  }}
                  className="px-2 py-1 border rounded-md text-white bg-red-500 font-semibold"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
