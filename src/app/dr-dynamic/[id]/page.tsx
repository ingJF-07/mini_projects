import { Item } from "@/app/models/Characters.model";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{ id: string }>;
};

const getSingle = async (id: string) => {
  const requestApi = await fetch(
    `https://dragonball-api.com/api/characters/${id}`,
  );

  const data: Item = await requestApi.json();
  return data;
};

export default async function SingleCharacterById({ params }: Props) {
  const { id } = await params;
  const personaje = await getSingle(id);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* HEADER */}
      <header className="bg-slate-900 text-white p-6 text-center shadow">
        <h1 className="text-2xl font-bold tracking-wide">
          Dragon Ball Characters
        </h1>
      </header>

      {/* CONTENT */}
      <main className="max-w-5xl mx-auto p-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* NAME */}
          <h2 className="text-3xl font-bold text-center mb-10">
            {personaje.name}
          </h2>

          {/* CHARACTER INFO */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* IMAGE */}
            <div className="flex-1 flex justify-center">
              <img
                src={personaje.image}
                alt={personaje.name}
                className="h-80 object-contain drop-shadow-xl"
              />
            </div>

            {/* DESCRIPTION */}
            <div className="flex-1 text-gray-700 leading-relaxed text-lg">
              <p>{personaje.description}</p>
            </div>
          </div>

          {/* TRANSFORMATIONS */}
          <section className="mt-12">
            <h3 className="text-xl font-semibold mb-6 text-center">
              Transformations
            </h3>

            {personaje.transformations.length === 0 && (
              <p className="text-center text-gray-500">
                Este personaje no tiene transformaciones
              </p>
            )}

            {personaje.transformations.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {personaje.transformations.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-50 rounded-lg p-4 flex flex-col items-center shadow-sm hover:shadow-md transition"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={100}
                      height={120}
                      className="object-contain"
                    />

                    <p className="mt-2 font-medium text-center">{item.name}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* BACK BUTTON */}
          <div className="mt-10 text-center">
            <Link
              href="/dr-dynamic"
              className="text-blue-600 hover:underline font-medium"
            >
              ← Back
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
