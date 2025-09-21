import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function BookForm({ initialData, onClose, onCreate, onUpdate }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      publishedYear: "",
      status: "Available",
    },
  });

  useEffect(() => {
    if (initialData) {
      const id = initialData._id || initialData.id;
      reset({ ...initialData, id });
    } else {
      reset();
    }
  }, [initialData, reset]);

  const submit = (data) => {
    const payload = {
      title: data.title,
      author: data.author,
      genre: data.genre,
      publishedYear: data.publishedYear,
      status: data.status,
    };
    if (initialData) {
      const id = initialData._id || initialData.id;
      onUpdate(id, payload);
    } else {
      onCreate(payload);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded shadow w-full max-w-lg p-6">
        <h3 className="text-lg font-semibold mb-3 ">
          {initialData ? "Edit Book" : "Add Book"}
        </h3>
        <form onSubmit={handleSubmit(submit)} className="space-y-3">
          <div>
            <label className="block text-sm mb-2 font-semibold">Title</label>
            <input
              {...register("title", { required: true })}
              className="w-md border-gray-400 border p-2 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 font-semibold">Author</label>
            <input
              {...register("author", { required: true })}
              className="w-md border-gray-400 border p-2 rounded-md"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-2 font-semibold">Genre</label>
              <input
                {...register("genre")}
                className="w-full border-gray-400 border p-2 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 font-semibold">
                Published Year
              </label>
              <input
                {...register("publishedYear")}
                type="number"
                className="w-full border-gray-400 border p-2 rounded-md"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-2 font-semibold">Status</label>
            <select
              {...register("status")}
              className="w-md border-gray-400 border p-2 rounded-md font-semibold"
            >
              <option>Available</option>
              <option>Issued</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border-gray-400 border p-2 rounded-md bg-red-500 text-white font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded font-semibold"
            >
              {initialData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
