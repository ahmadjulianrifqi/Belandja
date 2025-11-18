"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="bg-emerald-500 px-4 py-2 rounded text-white hover:bg-emerald-600 text-center"
    >
      Cetak Struk
    </button>
  );
}
