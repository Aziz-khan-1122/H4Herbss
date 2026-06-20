import React, { useState } from "react";
import { FlaskConical, ShieldCheck, Download, CheckCircle, FileText, Award, Calendar, Layers, Printer, Sparkles } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product } from "../types";

export default function ScienceLab() {
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);

  const matchedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  // Alkaline nutrition chart data
  const alkalineDirectory = [
    { category: "Alkaline Leafy Greens", items: ["Burdock Root", "Dandelion Greens", "Wild Kale", "Sea Minerals", "Nettle Leaf"] },
    { category: "Alkaline System Fruits", items: ["Elderberry", "Key Limes", "Seeded Melons", "Black Mission Figs", "Prickly Pear"] },
    { category: "Approved Cell Food Ions", items: ["Iron Fluorine", "Organic Iodine", "Sulfur Ions", "Ionic Magnesium", "Potassium Bios"] },
  ];

  return (
    <div id="science-lab-section" className="max-w-7xl mx-auto px-4 py-8 space-y-12 animate-fade-in">
      {/* Intro Banner Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-lg text-emerald-400 font-mono text-[10px] tracking-widest uppercase font-extrabold">
            <FlaskConical className="w-4 h-4 text-emerald-400" />
            Empirical Bio-Analysis
          </div>
          <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-[#f5f5f4] tracking-tight">
            100% Lab Verified Purity (COA)
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans max-w-2xl">
            Herbal supplements are only of value if they are clean. At H4Herbs, every batch is subjected to rigorous, triple-independent laboratory evaluation confirming the zero presence of lead, arsenic, mold, or industrial chemicals. Type any batch number below to verify raw certificates directly.
          </p>
        </div>
        <div className="flex gap-4 shrink-0">
          <div className="text-center p-4 bg-zinc-950/60 border border-zinc-800 rounded-2xl w-28 shadow">
            <p className="text-sm font-mono font-extrabold text-emerald-400">0.00%</p>
            <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 mt-1">Chemicals</p>
          </div>
          <div className="text-center p-4 bg-zinc-950/60 border border-zinc-800 rounded-2xl w-28 shadow">
            <p className="text-sm font-mono font-extrabold text-amber-400">100%</p>
            <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 mt-1">Organic</p>
          </div>
        </div>
      </div>

      {/* Main Grid: COA Viewer vs Food Index */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: COA Certificate Generator (8/12 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800/90 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-lg font-sans font-bold text-stone-100 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Certificate of Analysis Batch Checker
              </h3>

              {/* Product Selector Dropdown Selector */}
              <div id="product-picker-container" className="relative">
                <select
                  id="coa-product-select"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="bg-zinc-950 text-stone-200 border border-zinc-800 rounded-xl px-4 py-2 text-xs font-mono font-semibold focus:outline-none focus:border-emerald-500/50 appearance-none pr-10 cursor-pointer shadow"
                >
                  {PRODUCTS.map((prod) => (
                    <option key={prod.id} value={prod.id}>
                      {prod.name.split(" ")[0]}.. - Batch {prod.labReport.batchNumber}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center px-1 text-zinc-400 font-mono text-[10px]">
                  ▼
                </div>
              </div>
            </div>

            {/* Certificate Form Design (Authentic Look) */}
            <div 
              id={`printable-coa-${matchedProduct.id}`}
              className="bg-[#fafaf9] text-zinc-900 rounded-2xl p-6 md:p-8 border border-stone-200 shadow-inner space-y-6 relative print:p-0 print:border-none"
            >
              {/* Certificate Head Header */}
              <div className="flex justify-between items-start border-b border-stone-300 pb-5">
                <div className="space-y-1">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-emerald-800 font-extrabold flex items-center gap-1.5 leading-none">
                    <Award className="w-4 h-4 text-emerald-700" />
                    Authorized Verification Report
                  </span>
                  <h4 className="text-lg sm:text-xl font-sans font-black tracking-tight text-stone-900">
                    H4Herbs Lab Analytics, LLC
                  </h4>
                  <p className="text-[10px] font-mono text-zinc-500 leading-tight">
                    Authorized Assay Facility • Certified Organic GMP Standards
                  </p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-800 shrink-0 border border-emerald-200 shadow-md">
                  <ShieldCheck className="w-7 h-7" />
                </div>
              </div>

              {/* Certificate Meta Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-5 border-b border-stone-200 text-stone-700">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase text-zinc-400 font-extrabold tracking-wider block">Tested Supplement</label>
                  <p className="text-xs font-sans font-bold leading-tight text-neutral-800">{matchedProduct.name}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase text-zinc-400 font-extrabold tracking-wider block">Laboratory Batch ID</label>
                  <p className="text-xs font-mono font-bold leading-tight text-emerald-800">{matchedProduct.labReport.batchNumber}</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase text-zinc-400 font-extrabold tracking-wider block">Methodology Sourcing</label>
                  <p className="text-xs font-sans font-bold leading-tight text-neutral-800">Spectrochemical / HPLC</p>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase text-zinc-400 font-extrabold tracking-wider block">Certification Date</label>
                  <p className="text-xs font-sans font-bold leading-tight text-stone-600">{matchedProduct.labReport.testDate}</p>
                </div>
              </div>

              {/* Lab Test Parameters & Readings Table */}
              <div className="space-y-3">
                <h5 className="text-[10px] font-mono tracking-widest uppercase text-stone-400 font-extrabold">
                  Assay Compound Breakdown & Target Clearing
                </h5>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans" id="coa-report-table">
                    <thead>
                      <tr className="border-b border-stone-200 text-[10px] font-mono text-stone-400 uppercase font-extrabold">
                        <th className="py-2">Test Component</th>
                        <th className="py-2">Specification Limit</th>
                        <th className="py-2 text-right">Batch Reading</th>
                        <th className="py-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-150 text-neutral-800 font-light">
                      <tr>
                        <td className="py-3 font-semibold text-neutral-900">Compound Purity Sizing</td>
                        <td className="py-3 font-mono">≥ 98.0% Raw Sourced</td>
                        <td className="py-3 font-mono text-right font-bold text-neutral-900">{matchedProduct.labReport.purity}</td>
                        <td className="py-3 text-right text-emerald-700 font-bold">✓ PASS</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-semibold text-neutral-900">Heavy Metals Cleavage</td>
                        <td className="py-3 font-mono">ND (No Heavy Detects)</td>
                        <td className="py-3 font-mono text-right font-medium text-emerald-700">{matchedProduct.labReport.heavyMetals}</td>
                        <td className="py-3 text-right text-emerald-700 font-bold">✓ PASS</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-semibold text-neutral-900">Microbial / Yeast & Mold</td>
                        <td className="py-3 font-mono">USP &lt;2021&gt; Compliant</td>
                        <td className="py-3 font-mono text-right font-bold text-neutral-900">{matchedProduct.labReport.microbiology}</td>
                        <td className="py-3 text-right text-emerald-700 font-bold">✓ PASS</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-semibold text-neutral-900">Solvent / Chemical Residues</td>
                        <td className="py-3 font-mono">0.00% Zero Synthetics</td>
                        <td className="py-3 font-mono text-right text-emerald-600">ND (Passed)</td>
                        <td className="py-3 text-right text-emerald-700 font-bold">✓ PASS</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom Verification Signatures */}
              <div className="pt-6 border-t border-stone-200 grid grid-cols-2 gap-8 items-center">
                <div className="space-y-1">
                  <p className="text-[9px] font-mono lowercase tracking-wider text-stone-400 font-extrabold">QA Director Attest</p>
                  <p className="signature font-serif italic text-lg text-emerald-800 tracking-wider">Dr. H. Tareen</p>
                  <p className="text-[10px] font-mono text-zinc-500">H4Herbs Head of Chemistry</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[9px] font-mono uppercase text-stone-400 font-extrabold tracking-wider">Official Stamp</p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 border-2 border-emerald-800/80 rounded-lg text-emerald-800 font-mono text-[10px] font-black uppercase text-center tracking-widest rotate-2 shadow-sm">
                    ✓ H4HERBS SECURE BATCH
                  </div>
                </div>
              </div>
            </div>

            {/* Print and Save Actions */}
            <div className="flex gap-4">
              <button
                id="btn-print-coa"
                onClick={() => window.print()}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-zinc-950 hover:bg-zinc-850 hover:text-white border border-zinc-800 rounded-xl text-xs text-zinc-400 font-sans font-semibold transition-all shadow cursor-pointer active:scale-95"
              >
                <Printer className="w-4 h-4 text-emerald-500" />
                Print Certificate Batch Record
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Alkaline Compound Sourcing Chart (4/12 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800/90 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest text-[#d8b4fe] uppercase font-extrabold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#c084fc]" />
                Sebi Cellular Nutrition
              </span>
              <h3 className="text-lg font-sans font-extrabold text-stone-100 tracking-tight">
                Alkaline Botanical Library
              </h3>
              <p className="text-xs text-zinc-400 leading-normal font-sans pt-1">
                Herbs that align with cellular wellness. Here is our prioritized list of organic botanicals used in our formulations:
              </p>
            </div>

            <div className="space-y-4" id="alkaline-directory-accordion">
              {alkalineDirectory.map((cat, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-zinc-950/65 border border-zinc-800/80 space-y-2.5">
                  <h4 className="text-xs font-mono tracking-wide text-amber-400 font-bold uppercase">
                    {cat.category}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item, i) => (
                      <span key={i} className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-300 font-sans">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-950/15 border border-amber-900/30 text-[11px] text-zinc-400 leading-relaxed font-sans">
              <strong className="text-amber-400">The Mucusless Principle:</strong> Alkalinity is designed to cleanse mucus and system acids from tissues, establishing an environment where cells function optimally. Every capsule in our inventory is strictly alkali-certified.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
