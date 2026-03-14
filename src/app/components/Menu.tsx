import Link from "next/link";
import React from "react";

const Menu = () => {
  return (
    <nav className="flex justify-center pt-10">
      <ul className="w-64 space-y-3">

        <li>
          <Link
            href="/ssr-landing"
            className="block rounded-lg bg-slate-100 px-4 py-3 font-medium
            hover:bg-blue-500 hover:text-white
            transition duration-200 shadow-sm"
          >
            SSR – Server Side Rendering
          </Link>
        </li>

        <li>
          <Link
            href="/csr-passwords"
            className="block rounded-lg bg-slate-100 px-4 py-3 font-medium
            hover:bg-green-500 hover:text-white
            transition duration-200 shadow-sm"
          >
            CSR – Client Side Rendering
          </Link>
        </li>

        <li>
          <Link
            href="/dr-dynamic"
            className="block rounded-lg bg-slate-100 px-4 py-3 font-medium
            hover:bg-purple-500 hover:text-white
            transition duration-200 shadow-sm"
          >
            DR – Dynamic Rendering
          </Link>
        </li>

      </ul>
    </nav>
  );
};

export default Menu;