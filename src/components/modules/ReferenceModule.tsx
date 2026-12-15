import { ExternalLink, BookCheck, Info } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import {
  HSK_BENCHMARKS,
  JLPT_BENCHMARKS,
  OFFICIAL_RESOURCES,
} from "../../data/authenticModules";

interface ReferenceModuleProps {
  program: ProgramType;
  accentText: string;
}

export default function ReferenceModule({ program, accentText }: ReferenceModuleProps) {
  const resources = OFFICIAL_RESOURCES.filter(
    (r) => r.program === program || r.program === "ALL"
  );

  return (
    <div className="space-y-6">
      {/* Official Benchmarks */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h3 className="font-bold text-base flex items-center gap-2">
              <BookCheck className={`w-5 h-5 ${accentText}`} />
              Standar &amp; Benchmark Resmi ({program})
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              {program === "JLPT"
                ? "Berdasarkan struktur resmi jlpt.jp (Skala 180 poin; wajib lolos nilai total DAN minimum per seksi)."
                : "Berdasarkan standar CTI / chinesetest.cn (perbandingan HSK 2.0 klasik vs HSK 3.0 terbaru)."}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          {program === "JLPT" ? (
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-mono text-xs">
                  <th className="py-2.5 pr-4">Level</th>
                  <th className="py-2.5 pr-4">Est. Kanji</th>
                  <th className="py-2.5 pr-4">Est. Kosakata</th>
                  <th className="py-2.5 pr-4">Tata Bahasa</th>
                  <th className="py-2.5 pr-4">Passing Score</th>
                  <th className="py-2.5">Fokus Can-Do</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70">
                {JLPT_BENCHMARKS.map((row) => (
                  <tr key={row.level} className="hover:bg-zinc-950/60">
                    <td className="py-2.5 pr-4 font-mono font-bold text-emerald-400">{row.level}</td>
                    <td className="py-2.5 pr-4 font-mono">{row.kanji}</td>
                    <td className="py-2.5 pr-4 font-mono">{row.vocab}</td>
                    <td className="py-2.5 pr-4 font-mono">{row.grammar}</td>
                    <td className="py-2.5 pr-4 font-mono text-amber-400">{row.passScore}</td>
                    <td className="py-2.5 text-zinc-300">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-mono text-xs">
                  <th className="py-2.5 pr-4">Level</th>
                  <th className="py-2.5 pr-4">HSK 2.0 (Kata)</th>
                  <th className="py-2.5 pr-4">HSK 3.0 (Kata)</th>
                  <th className="py-2.5 pr-4">CEFR</th>
                  <th className="py-2.5">Fokus Penguasaan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70">
                {HSK_BENCHMARKS.map((row) => (
                  <tr key={row.level} className="hover:bg-zinc-950/60">
                    <td className="py-2.5 pr-4 font-mono font-bold text-amber-400">{row.level}</td>
                    <td className="py-2.5 pr-4 font-mono">{row.hsk20}</td>
                    <td className="py-2.5 pr-4 font-mono text-emerald-400">{row.hsk30}</td>
                    <td className="py-2.5 pr-4 font-mono">{row.cefr}</td>
                    <td className="py-2.5 text-zinc-300">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="flex items-start gap-2 bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-400">
          <Info className="w-4 h-4 shrink-0 text-zinc-400 mt-0.5" />
          <p>
            {program === "JLPT"
              ? "Catatan resmi jlpt.jp: sejak revisi 2010 tidak ada daftar kata/kanji tertutup resmi; angka di atas adalah acuan kurikuler standar. Minimum per seksi wajib terpenuhi (N5–N4: 38/120 & 19/60; N3–N1: 19/60 per seksi)."
              : "Catatan: HSK 3.0 (300–5.400 kata untuk Level 1–6) memperluas kosakata dibanding HSK 2.0 klasik (150–5.000 kata) dan menambahkan tingkat lanjut 7–9."}
          </p>
        </div>
      </section>

      {/* Authentic External Portals */}
      <section className="space-y-3">
        <h3 className="font-bold text-base">Direktori Sumber Belajar Otentik &amp; Gratis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-500 rounded-2xl p-5 flex flex-col justify-between gap-3 transition group"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                    {res.category}
                  </span>
                  <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 transition" />
                </div>
                <h4 className={`font-bold text-base mt-2 ${accentText}`}>{res.name}</h4>
                <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed">{res.description}</p>
              </div>
              <span className="text-[11px] font-mono text-zinc-500 truncate">{res.url}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
