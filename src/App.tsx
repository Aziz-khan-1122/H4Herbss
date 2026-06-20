import React, { useState } from "react";
import { Plus, Minus, Trash2, Search, ArrowRight, ShieldCheck, ShoppingBag, X, Award, Leaf, Flame, Sparkles } from "lucide-react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Quiz from "./components/Quiz";
import ScienceLab from "./components/ScienceLab";
import Checkout from "./components/Checkout";
import AIGuide from "./components/AIGuide";

import { PRODUCTS } from "./data";
import { Product, CartItem } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("store");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Real-time calculation inputs
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  const cartTotal = Math.round(
    cart.reduce((acc, item) => {
      const capIdx = item.product.sizes.indexOf(item.selectedSize);
      const price = capIdx === 1 ? Math.round(item.product.price * 1.7 * 100) / 100 : item.product.price;
      return acc + price * item.quantity;
    }, 0) * 100
  ) / 100;

  // Search/Filter matching products
  const cleanSearchQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((prod) => {
    const matchesSearch =
      prod.name.toLowerCase().includes(cleanSearchQuery) ||
      prod.subtitle.toLowerCase().includes(cleanSearchQuery) ||
      prod.tags.some((t) => t.toLowerCase().includes(cleanSearchQuery));
    const matchesCategory = selectedCategory === "all" || prod.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const dup = [...prev];
        dup[existingIdx].quantity += 1;
        return dup;
      } else {
        return [...prev, { product, quantity: 1, selectedSize: size }];
      }
    });
  };

  const updateCartQuantity = (productId: string, size: string, adjustment: number) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === productId && item.selectedSize === size
      );

      if (existingIdx === -1) return prev;

      const dup = [...prev];
      const newQuantity = dup[existingIdx].quantity + adjustment;

      if (newQuantity <= 0) {
        dup.splice(existingIdx, 1);
      } else {
        dup[existingIdx].quantity = newQuantity;
      }
      return dup;
    });
  };

  const handleRemoveFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedSize === size)));
  };

  const handleViewLabCOA = (productId: string) => {
    setActiveTab("science-lab");
    // Trigger scroll scroll top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-stone-100 flex flex-col font-sans antialiased overflow-x-hidden selection:bg-emerald-500/20 selection:text-emerald-400">
      
      {/* Prime Header & Navigation System */}
      <Navbar
        activeTab={activeTab === "checkout" ? "store" : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsCartOpen(false);
        }}
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        cartCount={cartCount}
      />

      {/* Main Container Viewport routing */}
      <main className="flex-grow pb-16">
        
        {/* Render Tab 1: Sourcing Shop Store */}
        {activeTab === "store" && (
          <div className="space-y-12">
            
            {/* Top High-Contrast Hero Banner Overlay */}
            <section id="store-hero" className="relative h-[480px] bg-zinc-900 flex items-center overflow-hidden">
              <img
                src="/src/assets/images/h4herbs_hero_banner_1781989430696.jpg"
                alt="H4Herbs Luxury Organic Wellness and Apothecary Background"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-65 scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/85 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-700/60 rounded-xl text-amber-400 font-mono text-[10px] tracking-widest uppercase font-extrabold shadow-lg">
                  <Award className="w-4 h-4 text-emerald-400" />
                  Triple-Lab Evaluated Purity
                </div>

                <div className="space-y-3 max-w-2.5xl">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black tracking-tight text-stone-100 leading-none">
                    Bio-Cellular <br className="hidden sm:inline" />
                    <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-400 bg-clip-text text-transparent">
                      Alkaline Nutrition
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                    Restore your physical matrix with 102 organic trace minerals, raw Himalayan Shilajit, and wildcrafted Sea Moss. Cultivated according to ancient herbal methodologies, verified with modern chemical spectroscopy.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    id="hero-quiz-cta"
                    onClick={() => setActiveTab("quiz")}
                    className="flex items-center justify-center gap-1.5 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 font-sans text-xs font-bold rounded-xl transition-all shadow-md group border border-emerald-400 cursor-pointer text-center"
                  >
                    Take Biological Test <ArrowRight className="w-4 h-4 text-zinc-950 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    id="hero-coa-cta"
                    onClick={() => setActiveTab("science-lab")}
                    className="flex items-center justify-center gap-1.5 px-6 py-3.5 bg-zinc-900/90 hover:bg-zinc-800 active:scale-95 text-[#e2e8f0] font-sans text-xs font-bold rounded-xl transition-all border border-zinc-800 cursor-pointer text-center"
                  >
                    Verify Lab Certificates (COA)
                  </button>
                </div>
              </div>
            </section>

            {/* Interactive Filters Grid & Search Console */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-zinc-800/80">
                
                {/* Sourcing Category Tabs Category Tabs */}
                <div className="flex flex-wrap items-center gap-1.5" id="store-category-filters">
                  {[
                    { id: "all", name: "Browse All" },
                    { id: "cellular", name: "Cellular Nutrition" },
                    { id: "vitality", name: "Energy & Vitality" },
                    { id: "immunity", name: "Immune Sourcing" },
                    { id: "teas", name: "Loose-Leaf Teas" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      id={`cat-filter-btn-${cat.id}`}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold font-sans border transition-all ${
                        selectedCategory === cat.id
                          ? "bg-zinc-900 text-amber-400 border-zinc-750 shadow"
                          : "bg-zinc-950 text-zinc-400 hover:text-stone-200 border-transparent hover:bg-zinc-900/60"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                {/* Sourcing Search Tool */}
                <div className="relative max-w-sm w-full" id="store-search-field">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    id="product-search-input"
                    type="text"
                    value={searchQuery === " " ? "" : searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search compound, tags or ingredients..."
                    className="w-full bg-zinc-950 text-stone-200 border border-zinc-850 focus:outline-none focus:border-emerald-500/50 rounded-xl pl-10 pr-4 py-2.5 text-xs font-sans transition-all"
                  />
                  {searchQuery && searchQuery !== " " && (
                    <button
                      id="search-clear-btn"
                      onClick={() => setSearchQuery(" ")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

              </div>

              {/* Grid: Matches Matches items */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2" id="store-product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      onViewReport={handleViewLabCOA}
                    />
                  ))}
                </div>
              ) : (
                /* Empty state feedback */
                <div className="py-20 text-center space-y-3 bg-zinc-900/30 rounded-2xl border border-zinc-850 mx-auto max-w-lg" id="store-empty-search">
                  <Leaf className="w-10 h-10 text-zinc-650 mx-auto animate-pulse" />
                  <h4 className="text-sm font-sans font-extrabold text-stone-400">Zero Compounds matched your search</h4>
                  <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                    Try adjusting your filters or refining your spelling. You can also consult our AI Wellness Advisor.
                  </p>
                  <button
                    id="search-reset-btn"
                    onClick={() => {
                      setSearchQuery(" ");
                      setSelectedCategory("all");
                    }}
                    className="px-4 py-2 bg-zinc-950 rounded-xl border border-zinc-800 text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 font-sans cursor-pointer pt-3"
                  >
                    Reset Sourcing filters
                  </button>
                </div>
              )}
            </section>

            {/* Section: Alkaline Wellness Trust Badges */}
            <section className="bg-zinc-900/40 border-t border-b border-zinc-900/80 py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex gap-4 items-start" id="trust-badge-1">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center shadow shrink-0">
                    <Leaf className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-sm font-bold text-stone-200">100% Wild Sourced</h5>
                    <p className="text-xs text-zinc-400 leading-normal font-sans">
                      Authentically wildcrafted from pristine oceanic systems and mountain altitudes. Zero toxic pesticide exposure.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start" id="trust-badge-2">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center shadow shrink-0">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-sm font-bold text-stone-200">Independently Certified</h5>
                    <p className="text-xs text-zinc-400 leading-normal font-sans">
                      Subject to rigorous ICP-MS heavy-metal verification scanning. Verified Certificate of Analysis (COA) for every batch.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start" id="trust-badge-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-450 flex items-center justify-center shadow shrink-0">
                    <Flame className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-sm font-bold text-stone-200">High-Fidelity Bioavailability</h5>
                    <p className="text-xs text-zinc-400 leading-normal font-sans">
                      Our plants contain natural organic mineral salts making them immediately recognizable by your cellular block.
                    </p>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* Render Tab 2: Wellness Quiz */}
        {activeTab === "quiz" && (
          <Quiz
            onAddToCart={(prod, size) => {
              handleAddToCart(prod, size);
              setIsCartOpen(true);
            }}
            setActiveTab={setActiveTab}
          />
        )}

        {/* Render Tab 3: Chemistry Lab Certificate viewer */}
        {activeTab === "science-lab" && <ScienceLab />}

        {/* Render Tab 4: AI Advisor Advisor */}
        {activeTab === "ai-guide" && <AIGuide />}

        {/* Render Tab 5: Sourcing Checkout form */}
        {activeTab === "checkout" && (
          <Checkout
            cart={cart}
            cartTotal={cartTotal}
            onClearCart={handleClearCart}
            onClose={() => setActiveTab("store")}
          />
        )}

      </main>

      {/* Footer Design Sourcing info */}
      <footer className="border-t border-zinc-900 py-8 bg-zinc-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-widest text-[#f5f5f4] font-sans">H4Herbs</span>
            <span className="text-zinc-750 font-mono text-xs">|</span>
            <p className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Ancient Science, Modern Assay</p>
          </div>
          <p className="text-[10px] text-zinc-600 font-mono uppercase">
            © 2026 H4Herbs Alkaline Cellular, LLC. All Sourcing Guaranteed Wildcrafted.
          </p>
        </div>
      </footer>

      {/* Sliding Shopping Drawer Overlays */}
      {isCartOpen && (
        <div id="shopping-cart-drawer" className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-xs animate-fade-in">
          
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 cursor-pointer"
          />

          <div className="relative w-full max-w-md bg-zinc-900 h-full shadow-2xl flex flex-col justify-between border-l border-zinc-800/80">
            {/* Drawer Header Drawer Header */}
            <div className="p-5 border-b border-zinc-800 bg-zinc-950/60 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold font-sans text-stone-200">
                  Your Cellular Basket
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] font-mono text-zinc-400 font-extrabold">
                  {cartCount}
                </span>
              </div>

              <button
                id="close-cart-btn"
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-all"
                aria-label="Close shopping drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Basket Items Logs */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length > 0 ? (
                cart.map((item, idx) => {
                  const sizeIdx = item.product.sizes.indexOf(item.selectedSize);
                  const price = sizeIdx === 1 ? Math.round(item.product.price * 1.7 * 100) / 100 : item.product.price;
                  return (
                    <div 
                      key={`${item.product.id}-${item.selectedSize}`}
                      id={`cart-item-${item.product.id}`}
                      className="flex gap-4 p-3 bg-zinc-950/50 rounded-xl border border-zinc-850 items-center justify-between group"
                    >
                      {/* Product Thumbnail Pic */}
                      <div className="w-12 h-12 rounded-lg bg-zinc-900 overflow-hidden border border-zinc-800 shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Detail Info Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-stone-200 line-clamp-1 font-sans">
                          {item.product.name}
                        </h4>
                        <p className="text-[9px] font-mono text-zinc-500 mt-1 uppercase">
                          {item.selectedSize}
                        </p>
                        <div className="flex items-center gap-1.5 mt-2">
                          <button
                            id={`qty-minus-${item.product.id}`}
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, -1)}
                            className="p-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-stone-300 w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            id={`qty-plus-${item.product.id}`}
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, 1)}
                            className="p-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Total and Trash */}
                      <div className="text-right space-y-2 shrink-0">
                        <p className="text-xs font-mono font-bold text-stone-200">
                          ${(price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          id={`cart-item-trash-${item.product.id}`}
                          onClick={() => handleRemoveFromCart(item.product.id, item.selectedSize)}
                          className="p-1 text-zinc-650 hover:text-rose-500 rounded-md transition-all cursor-pointer inline-block"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                /* Empty Basket status Empty Basket stage */
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                  <div className="p-4 rounded-3xl bg-zinc-950/80 border border-zinc-850/80 text-zinc-700">
                    <ShoppingBag className="w-10 h-10 text-zinc-600 animate-pulse mx-auto" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-stone-300 font-sans">
                      Your Sourcing Basket is Empty
                    </h5>
                    <p className="text-[10px] text-zinc-500 font-sans mt-1.5 max-w-[200px] leading-relaxed mx-auto">
                      Explore our wellness directory or take the biological test to begin cellular sourcing.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Checkout Pricing footer summaries */}
            <div className="p-5 border-t border-zinc-800 bg-zinc-950/60 space-y-5">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Assayed items total:</span>
                  <span className="font-mono text-zinc-300 font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-stone-200">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Estimated subtotal:
                  </span>
                  <span className="font-mono text-amber-400 text-base">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  id="checkout-btn"
                  disabled={cart.length === 0}
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveTab("checkout");
                  }}
                  className="flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-sans text-xs font-extrabold rounded-xl transition-all tracking-wide text-center uppercase disabled:opacity-45 disabled:cursor-not-allowed shadow active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4 text-zinc-950" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
