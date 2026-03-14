"use client";
import React, { useEffect, useState } from "react";
import { Characters, Item } from "../models/Characters.model";
import Loader from "../components/dynamic/Loader";

function DragonBallApiPage() {
  const [characters, setCharacters] = useState<Item[]>([]);

  useEffect(() => {
    getCharactes();
  }, []);

  const getCharactes = async () => {
    const requestApi = await fetch("https://dragonball-api.com/api/characters");
    const data: Characters = await requestApi.json();
    setCharacters(data.items);
  };

  return (
    <div className="bg-slate-100 min-h-screen">
      <header className="bg-slate-900 text-white p-5 text-center">
        <h1>Dragon Ball Charactes</h1>
      </header>
      <main className="max-w-4xl mx-auto py-5">
        {characters.length == 0 && <Loader />}
        {characters.length > 0 && (
          <div className="grid grid-cols-4 gap-5">
            {characters.map((item) => {
              return (
                <div className=" text-center p-5" key={item.id}>
                  <img className="h-60 mx-auto" src={item.image} alt={item.name} />
                  <h3 className="font-bold">{item.name}</h3>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default DragonBallApiPage;
