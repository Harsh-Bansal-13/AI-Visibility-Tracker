"use client";

import { useState } from "react";
import InputForm from "../components/InputForm";
import SummaryCards from "../components/SummaryCards";
import Charts from "../components/Charts";
import Leaderboard from "../components/Leaderboard";
import PromptBreakdown from "../components/PromptBreakdown";
import SkeletonCards from "@/components/SkeletonCards";
import { analyzeVisibility } from "../lib/api";
import { mockData } from "@/lib/mockData";

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (category, brands) => {
    setLoading(true);
    try {
      setData(null);
      const result = await analyzeVisibility({ category, brands });
      setData(result);
    } catch (e) {
      alert("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <main className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">AI Visibility Tracker</h1>

      <InputForm onAnalyze={handleAnalyze} loading={loading} />

      {loading && <SkeletonCards />}


      {data && (
        <>
          <SummaryCards summary={data.summary} />
          <Charts data={data.leaderboard} />
          <Leaderboard data={data.leaderboard} />
          <PromptBreakdown data={data.promptAnalysis} />
        </>
      )}
    </main>
  );
}
