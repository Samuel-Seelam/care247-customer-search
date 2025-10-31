import React from "react";
import AdvancedSearch from "./components/AdvancedSearch";
import { searchConfig } from "./config/searchConfig";

function App() {
  return (
    <div className="min-h-screen bg-[#f8f4ef] text-[#2d2b28] p-10 transition-colors duration-500">
      {/* Header */}
      <header className="mb-10 border-b border-[#d9cdbf] pb-4">
        <h1 className="text-4xl font-bold text-[#3b2f2f] tracking-tight">
          Care247 Customer Portal
        </h1>
        <p className="text-sm text-[#6b6259] mt-1">Smart Search System</p>
      </header>

      {/* Search Container */}
      <main className="bg-[#ffffff] shadow-lg rounded-2xl p-8 border border-[#ebe1d3]">
        <AdvancedSearch config={searchConfig} />
      </main>

      {/* Footer */}
      <footer className="mt-10 text-center text-sm text-[#7a7165]">
        © {new Date().getFullYear()} Care247 · All Rights Reserved
      </footer>
    </div>
  );
}

export default App;
