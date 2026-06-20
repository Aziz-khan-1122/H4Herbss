import React from "react";
import { ShoppingBag, BrainCircuit, HeartPulse, FlaskConical, Sparkles, Menu, X, ShieldCheck, Heart } from "lucide-react";
import { CartItem } from "../types";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  cartCount: number;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cart,
  setIsCartOpen,
  cartCount,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navigationItems = [
    { id: "store", name: "Premium Store", icon: HeartPulse },
    { id: "quiz", name: "Wellness Test", icon: BrainCircuit },
    { id: "ai-guide", name: "AI Wellness Advisor", icon: Sparkles },
    { id: "science-lab", name: "Certificate Lab (COA)", icon: FlaskConical },
  ];

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/60 shadow-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo Brand Brand Section */}
          <div 
            onClick={() => setActiveTab("store")}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-emerald-500 to-amber-500 flex items-center justify-center shadow-lg shadow-emerald-950/30 group-hover:scale-105 transition-all duration-300">
              <Heart className="w-5.5 h-5.5 text-zinc-950 fill-zinc-950" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-sans font-extrabold tracking-wider bg-gradient-to-r from-white via-stone-200 to-amber-400 bg-clip-text text-transparent">
                H4Herbs
              </span>
              <span className="text-[10px] font-mono tracking-[0.25em] text-emerald-500 uppercase leading-none font-bold">
                Alkaline Bio-Cellular
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1.5" id="desktop-nav">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-zinc-800/80 text-amber-400 border border-zinc-700 shadow-md shadow-black/45"
                      : "text-zinc-400 hover:text-stone-200 hover:bg-zinc-900/60 border border-transparent"
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 ${isActive ? "text-amber-400" : "text-zinc-400"}`} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Shopping Cart & Mobile Menu Controls */}
          <div className="flex items-center gap-3" id="nav-controls">
            {/* Lab Certified Quality Shield */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-zinc-900/80 border border-zinc-800 rounded-lg select-none">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                100% COA Certified
              </span>
            </div>

            {/* Shopping Cart Bag Button */}
            <button
              id="open-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-stone-200 hover:text-white transition-all duration-200 hover:scale-[1.03] shadow-md shadow-black/40"
              aria-label="Open your shopping cart"
            >
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 font-mono text-[10px] font-extrabold text-zinc-950 flex items-center justify-center animate-bounce shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-stone-200 border border-zinc-800 transition-all duration-200"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation menu */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden bg-zinc-950 border-b border-zinc-800/80 p-4 space-y-2.5">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                  isActive
                    ? "bg-zinc-800/80 text-amber-400 border border-zinc-700"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-amber-400" : "text-zinc-400"}`} />
                {item.name}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
