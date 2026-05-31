"use client";

import { useState } from "react";
import api from "@/lib/api";

type ProductForm = {
  brandName: string;
  productName: string;
  price: number | "";
  quantity: number | "";
  cp: number | "";
  sp: number | "";
  mp: number | "";
  description: string;
  image: File | null;
};

export default function UploadBrands() {
  const [form, setForm] = useState<ProductForm>({
    brandName: "",
    productName: "",
    price: "",
    quantity: "",
    cp: "",
    sp: "",
    mp: "",
    description: "",
    image: null,
  });
  const initialState = {
    brandName: "",
    productName: "",
    price: 0,
    quantity: 0,
    cp: 0,
    sp: 0,
    mp: 0,
    description: "",
    image: null,
  };

  const [preview, setPreview] = useState<string | null>(null);


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "description" ||
        name === "brandName" ||
        name === "productName"
          ? value
          : value === ""
          ? ""
          : Number(value),
    }));
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      const formData = new FormData();
  
      formData.append("brandName", form.brandName);
      formData.append("productName", form.productName);
      formData.append("price", form.price.toString());
      formData.append("quantity", form.quantity.toString());
      formData.append("cp", form.cp.toString());
      formData.append("sp", form.sp.toString());
      formData.append("mp", form.mp.toString());
      formData.append("description", form.description);
      console.log(form);
      
      if (form.image) {
        formData.append("image", form.image);
      }
  
      await api("/api/brand", {
        method: "POST",
        body: formData,
        isFormData: true,
      });
  
      // RESET AFTER SUCCESS
      setForm(initialState);
      setPreview(null);
  
      console.log("Uploaded successfully");
  
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-950 p-6">

      <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">

        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-400 mb-2">
          Upload Brand Product
        </h1>
        <p className="text-gray-400 mb-6">
          Add product details with image preview
        </p>

        {/* IMAGE UPLOAD */}
        <div className="mb-6 flex flex-col items-center">
          <label className="cursor-pointer w-full">
            <div className="border border-dashed border-white/20 rounded-xl p-6 text-center text-gray-300 hover:border-indigo-500 transition">
              Click to upload product image
            </div>

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImage}
            />
          </label>

          {/* Preview */}
          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-4 w-48 h-48 object-cover rounded-xl border border-white/10"
            />
          )}
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="grid grid-cols-2 gap-4">
            <input
              name="brandName"
              value={form.brandName}
              placeholder="Brand Name"
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />

            <input
              name="productName"
              placeholder="Product Name"
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <input name="price" type="number" placeholder="Price" onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl" />

            <input name="cp" type="number" placeholder="CP" onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl" />

            <input name="sp" type="number" placeholder="SP" onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl" />

            <input name="mp" type="number" placeholder="MP"
              onChange={handleChange}
              className="col-span-3 bg-black/40 text-white border border-white/10 p-3 rounded-xl" />
          </div>

          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl"
          />

          <textarea
            name="description"
            placeholder="Product description"
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl h-28"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold"
          >
            Upload Product
          </button>
        </form>
      </div>
    </div>
  );
}