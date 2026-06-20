import React, { useState } from "react";
import { Star, Eye, ShieldAlert, Sparkles, ShoppingBag, X, Check, FileCheck, RefreshCw } from "lucide-react";
import { Product, CartItem } from "../types";

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
  onViewReport: (productId: string) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onViewReport,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [showAddedCheck, setShowAddedCheck] = useState<boolean>(false);

  // Calculate price multiplier for larger sizing.
  const isSecondSizeSelected = product.sizes.indexOf(selectedSize) === 1;
  const currentPrice = isSecondSizeSelected ? Math.round(product.price * 1.7 * 100) / 100 : product.price;

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize);
    setShowAddedCheck(true);
    setTimeout(() => {
      setShowAddedCheck(false);
    }, 1800);
  };

  return (
    <>
      <div
        id={`product-card-${product.id}`}
        className="group relative flex flex-col bg-zinc-900 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-zinc-700/60 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-950/20 transform hover:-translate-y-1"
      >
        {/* Badge Indicator */}
        {product.featured && (
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1 px-3 py-1 bg-amber-500/90 text-zinc-950 rounded-full text-[10px] font-mono tracking-wider uppercase font-extrabold shadow-md">
            <Sparkles className="w-3 h-3 fill-zinc-950" />
            Core Remedy
          </div>
        )}

        {/* Product Image Section */}
        <div className="relative aspect-square w-full bg-zinc-800 overflow-hidden cursor-pointer" onClick={() => setIsDetailOpen(true)}>
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
          
          <button 
            id={`btn-quick-view-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsDetailOpen(true);
            }}
            className="absolute bottom-4 right-4 p-2.5 rounded-full bg-zinc-900/95 hover:bg-emerald-600/90 text-amber-400 group-hover:text-white transition-all duration-200 shadow-lg border border-zinc-700/50 scale-90 group-hover:scale-100"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Core Product Information */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[10px] font-mono tracking-[0.14em] uppercase text-emerald-400">
                {product.category}
              </span>
              <span className="text-zinc-600">•</span>
              <div className="flex items-center text-amber-400 text-xs gap-0.5">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="font-mono">{product.rating}</span>
                <span className="text-zinc-500">({product.reviewsCount})</span>
              </div>
            </div>

            <h3 className="text-base font-sans font-semibold text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-1">
              {product.name}
            </h3>
            
            <p className="text-xs text-zinc-400 mt-2 line-clamp-2">
              {product.subtitle}
            </p>

            {/* Dynamic Sizing Select Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  id={`size-btn-${product.id}-${size.split(" ")[0].toLowerCase()}`}
                  onClick={() => setSelectedSize(size)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all border ${
                    selectedSize === size
                      ? "bg-zinc-800 text-amber-400 border-amber-500/50 shadow-inner"
                      : "bg-zinc-950/40 text-zinc-500 border-zinc-800 hover:text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-800/80">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Pricing</span>
                <span className="text-lg font-mono font-extrabold text-stone-100">
                  ${currentPrice.toFixed(2)}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  id={`btn-add-to-cart-${product.id}`}
                  onClick={handleAddToCart}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-md focus:outline-none ${
                    showAddedCheck
                      ? "bg-emerald-600 text-white shadow-emerald-950/20 cursor-default"
                      : "bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 hover:shadow-lg hover:shadow-emerald-900/30 font-bold"
                  }`}
                >
                  {showAddedCheck ? (
                    <>
                      <Check className="w-3.5 h-3.5 animate-bounce" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exquisite Product Detail Overlay Modal */}
      {isDetailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div 
            id={`detail-modal-${product.id}`}
            className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800/90 rounded-3xl overflow-hidden shadow-2xl shadow-black my-8"
          >
            {/* Close Button Button */}
            <button
              id={`close-detail-modal-${product.id}`}
              onClick={() => setIsDetailOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-zinc-950/80 text-zinc-400 hover:text-stone-200 hover:bg-zinc-800/80 transition-all border border-zinc-800/50"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Column: Image & Lab Badges */}
              <div className="p-6 md:p-8 flex flex-col justify-between border-r border-zinc-800">
                <div>
                  <div className="relative aspect-square w-full rounded-2xl bg-zinc-800 overflow-hidden shadow-lg border border-zinc-700/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4 right-4 py-2 px-3 bg-zinc-950/80 backdrop-blur-md rounded-xl border border-zinc-800 flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                        Certified Product Batch
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 font-extrabold uppercase">
                        {product.labReport.batchNumber}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-zinc-950/60 border border-zinc-800/80 space-y-3">
                    <span className="text-[10px] font-mono tracking-widest text-[#d8b4fe] uppercase font-extrabold flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-[#c084fc]" />
                      Authentic Chemical Lab Analysis
                    </span>
                    <div className="grid grid-cols-2 gap-4 text-[11px] font-mono pt-1 text-zinc-300">
                      <div>
                        <p className="text-zinc-500">Purity Assay</p>
                        <p className="font-bold text-zinc-200 mt-1">{product.labReport.purity}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Heavy Metals Check</p>
                        <p className="font-bold text-emerald-400 mt-1">{product.labReport.heavyMetals}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Sterilization Assay</p>
                        <p className="font-bold text-zinc-200 mt-1">{product.labReport.microbiology}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Latest Tested Date</p>
                        <p className="font-bold text-zinc-400 mt-1">{product.labReport.testDate}</p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        id={`btn-open-coa-detail-${product.id}`}
                        onClick={() => {
                          setIsDetailOpen(false);
                          onViewReport(product.id);
                        }}
                        className="w-full py-1.5 flex items-center justify-center gap-1 bg-zinc-900 border border-zinc-700/50 hover:bg-zinc-800 hover:text-amber-300 text-zinc-400 text-[10px] uppercase font-mono tracking-wider rounded-lg transition-all"
                      >
                        <RefreshCw className="w-3 h-3 text-emerald-400 animate-spin-slow" />
                        Verify Raw Lab Records in COA Lab
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-[10px] text-zinc-500 font-mono italic">
                  *Disclaimer: These statements have not been evaluated by the Food and Drug Administration.
                </div>
              </div>

              {/* Right Column: Descriptions & Benefits */}
              <div className="p-6 md:p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase bg-zinc-800 text-amber-400 px-2.5 py-1 rounded-lg border border-zinc-700/40">
                      Category: {product.category}
                    </span>
                    <h2 className="text-xl md:text-2xl font-sans font-extrabold text-[#f5f5f4] tracking-tight mt-3">
                      {product.name}
                    </h2>
                    <p className="text-sm text-zinc-400 mt-1 italic font-medium">
                      {product.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {product.description}
                  </p>

                  {/* Therapeutic Benefits */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono tracking-widest text-emerald-400 uppercase font-extrabold">
                      Bio-Cellular Alkaline Benefits:
                    </h4>
                    <ul className="space-y-1.5">
                      {product.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300 font-sans">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Complete Ingredients List */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono tracking-widest text-[#a7f3d0] uppercase font-extrabold">
                      Standardized Compound Sourcing:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {product.ingredients.map((ing, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-zinc-950/60 border border-zinc-800 rounded-lg text-[10px] text-zinc-300 font-mono">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Use & Sizing Warnings */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="p-3.5 rounded-xl bg-zinc-950/50 border border-zinc-800">
                      <span className="block text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-wide">
                        Suggested Regime:
                      </span>
                      <p className="text-[11px] text-zinc-300 font-sans mt-1 leading-normal">
                        {product.suggestedUse}
                      </p>
                    </div>

                    {product.warnings && (
                      <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/30">
                        <span className="text-[10px] font-mono text-amber-400 font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                          Regime Precautionary:
                        </span>
                        <p className="text-[10px] text-zinc-400 font-sans mt-1 leading-normal">
                          {product.warnings}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Pricing & Add in Modal */}
                <div className="mt-8 pt-5 border-t border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block">Selected Option</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-mono text-zinc-300">{selectedSize}</span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-base font-mono font-bold text-amber-400">${currentPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      id={`modal-add-to-cart-${product.id}`}
                      onClick={handleAddToCart}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold tracking-wide transition-all ${
                        showAddedCheck
                          ? "bg-emerald-600 text-white cursor-default"
                          : "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 active:scale-95"
                      }`}
                    >
                      {showAddedCheck ? (
                        <>
                          <Check className="w-4 h-4 animate-bounce" />
                          Done Added!
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          Add to Daily Plan
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
