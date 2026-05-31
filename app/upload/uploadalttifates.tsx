"use client";

import { useState } from "react";

type AffiliateForm = {
  companyName: string;
  managerName: string;
  email: string;
  status: "active" | "inactive";
  sales: number | "";
  logo: File | null;
  brandInrolled?: string;
  monthlyStock?: number | "";
};

export default function UploadAffilates() {
  const [form, setForm] = useState<AffiliateForm>({
    companyName: "",
    managerName: "",
    email: "",
    status: "active",
    sales: "",
    logo: null,
    brandInrolled: "",
    monthlyStock: "",
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "sales" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  // 🖼️ Logo Upload
  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      logo: file,
    }));

    setLogoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("companyName", form.companyName);
    formData.append("managerName", form.managerName);
    formData.append("email", form.email);
    formData.append("status", form.status);
    formData.append("sales", form.sales.toString());

    if (form.logo) {
      
      formData.append("logo", form.logo);

    }

    await fetch("/api/affiliate", {
      method: "POST",
      body: formData,
    });
    console.log("Affiliate Data:", form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-950 p-6">

      {/* CARD */}
      <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-gray-400 mb-2">
          Add Affiliate Company
        </h1>
        <p className="text-gray-400 mb-6">
          Manage partner companies and track performance
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* LOGO UPLOAD */}
          <div className="border border-dashed border-white/20 p-4 rounded-xl text-center">
            <input type="file" accept="image/*" onChange={handleLogo} />

            {logoPreview && (
              <img
                src={logoPreview}
                alt="logo preview"
                className="mt-4 w-24 h-24 object-cover rounded-full mx-auto border border-white/10"
              />
            )}
          </div>

          {/* COMPANY + MANAGER */}
          <div className="grid grid-cols-2 gap-4">
            <input
              name="companyName"
              placeholder="Company Name"
              value={form.companyName}
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />

            <input
              name="managerName"
              placeholder="Manager Name"
              value={form.managerName}
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />
          </div>

          {/* EMAIL */}
          <input
            name="email"
            type="email"
            placeholder="Company Email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-black/40 text-white border border-white/10 p-3 rounded-xl"
          />

          {/* STATUS + SALES */}
          <div className="grid grid-cols-2 gap-4">

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <input
              name="sales"
              type="number"
              placeholder="Sales Amount"
              value={form.sales}
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />
            <input
              name="brandInrolled"
              type="text"
              placeholder="Brand Inrolled"
              value={form.brandInrolled}
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />
            <input
              name="monthlyStock"
              type="number"
              placeholder="Monthly Stock"
              value={form.monthlyStock}
              onChange={handleChange}
              className="bg-black/40 text-white border border-white/10 p-3 rounded-xl"
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold hover:opacity-90 transition"
          >
            Add Affiliate
          </button>
        </form>
      </div>
    </div>
  );
}