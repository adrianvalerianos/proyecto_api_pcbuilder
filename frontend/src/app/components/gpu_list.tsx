"use client";

import { useEffect, useState } from "react";

// ── Tipo ───────────────────────────────────────────────────────
type GPU = {
  id?: number;
  nombre: string;
  marca: string;
  modelo?: string;
  memoriaEspecs?: string;
  interfaz?: string;
  tdpW?: number;
  precioUsd?: number;
  cantidadStock?: number;
};

// ── Componente ─────────────────────────────────────────────────
export default function GpuList() {
  const [gpus, setGpus]       = useState<GPU[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:3001/gpu")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener los datos");
        return res.json();
      })
      .then((data) => {
        setGpus(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // ── Estados de carga y error ───────────────────────────────
  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-gray-400">Cargando GPUs...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-red-400">❌ {error}</p>
    </div>
  );

  // ── Vista principal ────────────────────────────────────────
  return (
    <main className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-3xl font-bold mb-2">Catálogo de GPUs</h1>
      <p className="text-gray-500 mb-8">{gpus.length} componentes encontrados</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gpus.map((gpu, index) => (
          <div
            key={gpu.id ?? index}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700
                       hover:border-violet-500 transition-colors"
          >
            {/* Encabezado */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-widest
                               text-violet-400 bg-violet-400/10 px-2 py-1 rounded">
                {gpu.marca}
              </span>
              {gpu.cantidadStock !== undefined && (
                <span className={`text-xs px-2 py-1 rounded font-medium
                  ${gpu.cantidadStock > 0
                    ? "bg-green-400/10 text-green-400"
                    : "bg-red-400/10 text-red-400"}`}>
                  {gpu.cantidadStock > 0
                    ? `${gpu.cantidadStock} en stock`
                    : "Sin stock"}
                </span>
              )}
            </div>

            {/* Nombre y modelo */}
            <h3 className="text-xl font-bold mb-1">{gpu.nombre}</h3>
            {gpu.modelo && (
              <p className="text-gray-400 text-sm mb-4">{gpu.modelo}</p>
            )}

            {/* Especificaciones */}
            <div className="space-y-2 text-sm text-gray-300">
              {gpu.memoriaEspecs && (
                <p>🧠 <span className="text-gray-400">Memoria:</span> {gpu.memoriaEspecs}</p>
              )}
              {gpu.interfaz && (
                <p>🔌 <span className="text-gray-400">Interfaz:</span> {gpu.interfaz}</p>
              )}
              {gpu.tdpW && (
                <p>⚡ <span className="text-gray-400">TDP:</span> {gpu.tdpW} W</p>
              )}
            </div>

            {/* Precio */}
            {gpu.precioUsd && (
              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="text-2xl font-bold text-green-400">
                  ${gpu.precioUsd.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}