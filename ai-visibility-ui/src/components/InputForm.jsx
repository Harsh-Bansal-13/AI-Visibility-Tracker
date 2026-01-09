"use client";
import { useState } from "react";

export default function InputForm({ onAnalyze, loading }) {
  const [category, setCategory] = useState("");
  const [brands, setBrands] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    const brandList = brands
      .split(",")
      .map(b => b.trim())
      .filter(Boolean);

    if (!category.trim()) {
      setError("Please enter a category.");
      return;
    }

    if (brandList.length === 0) {
      setError("Please enter at least one brand.");
      return;
    }

    setError("");
    onAnalyze(category.trim(), brandList);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      submit();
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <input
        className="border p-2 w-full mb-3 rounded"
        placeholder="Category (e.g. CRM software)"
        value={category}
        onChange={e => setCategory(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <input
        className="border p-2 w-full mb-3 rounded"
        placeholder="Brands (comma separated)"
        value={brands}
        onChange={e => setBrands(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {error && (
        <p className="text-red-600 text-sm mb-2">{error}</p>
      )}

      <button
        onClick={submit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Run Analysis"}
      </button>
    </div>
  );
}
