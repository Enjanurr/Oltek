"use client";

import { useState } from "react";

export default function Parse() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e: any) => {
    setFile(e.target.files[0]);
    setError(null);
    setSuccess(false);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please upload a PDF file.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://127.0.0.1:8000/api/upload/", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to process document");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "logistics_data.xlsx";
      a.click();

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-6">

      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-slate-200 p-10">

        <h1 className="text-3xl font-bold text-slate-800 text-center">
          Logistics PDF Parser
        </h1>

        <p className="text-slate-500 text-center mt-2 mb-8">
          Convert logistics PDF documents into structured Excel data.
        </p>

        {/* Upload Box */}
        <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-slate-400 transition">

          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-600
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:text-sm file:font-semibold
            file:bg-slate-800 file:text-white
            hover:file:bg-slate-700"
          />

          <p className="text-xs text-slate-400 mt-2">
            Supported format: PDF
          </p>
        </div>

        {/* Selected File */}
        {file && (
          <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700">
            📄 <strong>{file.name}</strong>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 bg-red-50 text-red-700 border border-red-200 p-3 rounded-lg text-sm">
            ❌ {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mt-4 bg-green-50 text-green-700 border border-green-200 p-3 rounded-lg text-sm">
            ✅ Excel file generated successfully.
          </div>
        )}

        {/* Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full mt-6 py-3 bg-slate-800 text-white font-semibold rounded-lg hover:bg-slate-700 transition disabled:opacity-50"
        >
          {loading ? "Processing Document..." : "Upload & Convert"}
        </button>

      </div>

      {/* Footer */}
      <p className="text-slate-500 text-sm mt-6 text-center max-w-md">
        Upload logistics contracts, shipment records, or bills of lading and automatically convert them into structured Excel datasets.
      </p>

    </div>
  );
}