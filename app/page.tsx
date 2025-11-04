"use client";

import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { SiGoogledrive } from "react-icons/si"; // Google Drive icon from react-icons


export default function Home() {
  const [loading, setLoading] = useState<"upscale" | "csv" | null>(null);

  const handleClick = async (type: "upscale" | "csv") => {
  setLoading(type);
  try {
    const response = await fetch("/api/requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ type }),
    });

    const data = await response.json();

    if (data.success) {
      toast.success(data.message);
    } else {
      throw new Error(data.message || "Something went wrong");
    }
  } catch (err: any) {
    toast.error(
      type === "upscale"
        ? "Failed to upscale image. Please try again."
        : "CSV generation failed. Please try again."
    );
  } finally {
    setLoading(null);
  }
};


  const isLoading = (type: "upscale" | "csv") => loading === type;

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-10 w-full max-w-lg text-center space-y-8">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
          AI Utility Dashboard
        </h1>
        <p className="text-gray-400 text-sm">
          Choose an action below — both may take some time to process.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
          <button
            onClick={() => handleClick("upscale")}
            disabled={isLoading("upscale")}
            className={`px-6 py-3 rounded-lg text-lg font-semibold w-full sm:w-auto transition-all duration-300
              ${
                isLoading("upscale")
                  ? "bg-gray-700 cursor-not-allowed opacity-70"
                  : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:shadow-[0_0_15px_rgba(168,85,247,0.5)]"
              }`}
          >
            {isLoading("upscale") ? (
              <div className="flex items-center justify-center gap-2">
                <span className="loader border-indigo-400" />
                Upscaling...
              </div>
            ) : (
              "Upscale"
            )}
          </button>

          <button
            onClick={() => handleClick("csv")}
            disabled={isLoading("csv")}
            className={`px-6 py-3 rounded-lg text-lg font-semibold w-full sm:w-auto transition-all duration-300
              ${
                isLoading("csv")
                  ? "bg-gray-700 cursor-not-allowed opacity-70"
                  : "bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)]"
              }`}
          >
            {isLoading("csv") ? (
              <div className="flex items-center justify-center gap-2">
                <span className="loader border-emerald-400" />
                Generating...
              </div>
            ) : (
              "Generate CSV"
            )}
          </button>
        </div>

        {loading && (
          <div className="flex flex-col items-center mt-10 space-y-4">
            <div
              className={`loader-large ${
                loading === "csv"
                  ? "border-t-emerald-400"
                  : "border-t-indigo-400"
              }`}
            />
            <p className="text-sm text-gray-400 italic">
              Please wait... it can take some time ⏳
            </p>
          </div>
        )}
      </div>

      {/* GOOGLE DRIVE FLOATING BUTTON */}
      <a
        href="https://drive.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 bg-white/10 backdrop-blur-md p-3 rounded-full text-green-400 hover:text-green-500 hover:shadow-lg transition-all duration-300 shadow-lg"
      >
        <SiGoogledrive size={28} />
      </a>
    </main>
  );
}
