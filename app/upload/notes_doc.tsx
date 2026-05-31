"use client";

import api from "@/lib/api";
import { useState } from "react";

type FormDataType = {
  title: string;
  description: string;
  notes: string;
  tags: string;
  document: File | null;
  image: File | null;
};

export default function NotesDocsUpload() {
  const [form, setForm] = useState<FormDataType>({
    title: "",
    description: "",
    notes: "",
    tags: "",
    document: null,
    image: null,
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [docName, setDocName] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDocument = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      document: file,
    }));

    setDocName(file.name);
  };

  // 🖼️ Image upload
  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      image: file,
    }));

    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("notes", form.notes);
    formData.append("tags", form.tags);

    if (form.document) {
      
      formData.append("document", form.document);
    }
    if (form.image) {
      formData.append("image", form.image);

    }

    await api("/api/notes-doc", {
      method: "POST",
      body: formData,
      isFormData: true,
    });
    console.log(form);
  };

  return (
    <div className="min-h-screen text-gray-400 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-950 p-6">

      {/* CARD */}
      <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-gray-400 mb-2">
          Upload Notes / Docs
        </h1>
        <p className="text-gray-400 mb-6">
          Create notes, upload documents and images in one place
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* TITLE + DESCRIPTION */}
          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl"
          />

          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl"
          />

          {/* NOTES */}
          <textarea
            name="notes"
            placeholder="Write your notes..."
            value={form.notes}
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl h-40 resize-none"
          />

          {/* TAGS */}
          <input
            name="tags"
            placeholder="Tags (comma separated)"
            value={form.tags}
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl"
          />

          {/* 📄 DOCUMENT UPLOAD */}
          <div className="border border-dashed border-white/20 p-4 rounded-xl text-center text-gray-300">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleDocument}
              className="text-white"
            />
            {docName && (
              <p className="mt-2 text-green-400 text-sm">
                📄 {docName}
              </p>
            )}
          </div>

          {/* 🖼️ IMAGE UPLOAD */}
          <div className="border border-dashed border-white/20 p-4 rounded-xl text-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="text-white"
            />

            {imagePreview && (
              <img
                src={imagePreview}
                alt="preview"
                className="mt-4 w-40 h-40 object-cover rounded-xl mx-auto border border-white/10"
              />
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
          >
            Upload Content
          </button>
        </form>
      </div>
    </div>
  );
}