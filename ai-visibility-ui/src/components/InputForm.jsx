"use client";
import { useState } from "react";

export default function InputForm({ onAnalyze, loading }) {
  const [category, setCategory] = useState("");
  const [brands, setBrands] = useState("");

  const submit = () => {
    const brandList = brands
      .split(",")
      .map(b => b.trim())
      .filter(Boolean);

    if (!category || brandList.length === 0) return;
    onAnalyze(category, brandList);
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <input
        className="border p-2 w-full mb-3"
        placeholder="Category (e.g. CRM software)"
        value={category}
        onChange={e => setCategory(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-3"
        placeholder="Brands (comma separated)"
        value={brands}
        onChange={e => setBrands(e.target.value)}
      />

      <button
        onClick={submit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
      >
        Run Analysis
      </button>
    </div>
  );
}
