import React from "react";

function TopBar() {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-700">
      <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col items-center">
        
        <h1 className="text-3xl font-bold tracking-wide">
          Modos de Renderizado en Next.js
        </h1>

        <p className="text-slate-400 mt-2 text-sm">
          SSR · CSR · Dynamic Rendering
        </p>

      </div>
    </header>
  );
}

export default TopBar;