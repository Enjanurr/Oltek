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
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">

      <div className="w-full max-w-xl border border-white/20 rounded-2xl p-8 shadow-lg">

        <h1 className="text-3xl font-semibold text-center mb-2">
          Logistics PDF → Excel
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Upload logistics documents and convert them into structured Excel data.
        </p>

        {/* File Upload */}
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-400
          file:mr-4 file:py-2 file:px-4
          file:rounded-md file:border-0
          file:text-sm file:font-semibold
          file:bg-white file:text-black
          hover:file:bg-gray-200"
        />

        {/* File Preview */}
        {file && (
          <div className="mt-4 text-sm text-gray-300">
            📄 Selected: <span className="font-medium">{file.name}</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 bg-red-100 text-red-700 border border-red-300 p-3 rounded-lg text-sm">
            ❌ {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mt-4 bg-green-100 text-green-700 border border-green-300 p-3 rounded-lg text-sm">
            ✅ Excel file generated successfully.
          </div>
        )}

        {/* Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full mt-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition cursor-pointer"
        >
          {loading ? "Processing Document..." : "Upload & Convert"}
        </button>
      </div>

      {/* Footer Info */}
      <p className="text-gray-500 text-sm mt-6 text-center max-w-md">
        This tool extracts logistics data such as shipment information,
        origins, destinations, and converts it into structured Excel format.
      </p>

    </div>
  );
}