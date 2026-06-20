import React, { useState } from "react";
import { CheckCircle2, ArrowRight, ShieldCheck, FileText, ShoppingBag, CreditCard, ChevronLeft, Calendar, HelpCircle, RefreshCw } from "lucide-react";
import { CartItem } from "../types";

interface CheckoutProps {
  cart: CartItem[];
  cartTotal: number;
  onClearCart: () => void;
  onClose: () => void;
}

export default function Checkout({
  cart,
  cartTotal,
  onClearCart,
  onClose,
}: CheckoutProps) {
  const [shippingMethod, setShippingMethod] = useState<string>("standard");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [zip, setZip] = useState<string>("");
  const [isCheckedOut, setIsCheckedOut] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Calcs
  const shippingCharge = shippingMethod === "express" ? 14.99 : 4.99;
  const taxCharge = Math.round(cartTotal * 0.08 * 100) / 100;
  const grandTotal = Math.round((cartTotal + shippingCharge + taxCharge) * 100) / 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !address) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCheckedOut(true);
    }, 1500);
  };

  const handleCompleteAndClear = () => {
    onClearCart();
    onClose();
  };

  if (isCheckedOut) {
    return (
      <div id="checkout-receipt-modal" className="max-w-2xl mx-auto p-6 md:p-8 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl relative overflow-hidden animate-fade-in text-center my-8">
        <div className="absolute top-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="inline-flex p-4 bg-emerald-500/20 text-emerald-400 rounded-full mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h2 className="text-2xl md:text-3xl font-sans font-black text-stone-100 tracking-tight">
          Alkaline Sourcing Initiated!
        </h2>
        <p className="text-sm text-zinc-400 mt-2 font-sans max-w-lg mx-auto leading-relaxed">
          Thank you for choosing biological health. Your order for premium herbal formulas is securely processing. A tracking link will be transmitted to <strong className="text-stone-300">{email}</strong> within 12 hours.
        </p>

        {/* Invoice Summary Invoice */}
        <div id="simulated-invoice" className="my-8 p-6 bg-zinc-950/70 border border-zinc-800/80 rounded-2xl text-left max-w-md mx-auto space-y-4">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-extrabold">Alkaline Invoice</span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">H4H-{Math.floor(100000 + Math.random() * 900000)}</span>
          </div>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {cart.map((item, idx) => {
              const capIdx = item.product.sizes.indexOf(item.selectedSize);
              const price = capIdx === 1 ? Math.round(item.product.price * 1.7 * 100) / 100 : item.product.price;
              return (
                <div key={idx} className="flex justify-between text-xs text-stone-300 font-sans">
                  <span>
                    {item.product.name.split(" ")[0]} ({item.selectedSize}) <span className="text-zinc-500">x{item.quantity}</span>
                  </span>
                  <span className="font-mono text-stone-400">${(price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          <div className="border-t border-zinc-800 pt-3 space-y-1.5 text-xs text-zinc-400 font-sans">
            <div className="flex justify-between">
              <span>Cellular Subtotal:</span>
              <span className="font-mono text-zinc-300">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Alkaline Shipping ({shippingMethod}):</span>
              <span className="font-mono text-zinc-300">${shippingCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Import Care Duty (Tax):</span>
              <span className="font-mono text-zinc-300">${taxCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-800 pt-3 text-sm font-bold text-stone-200">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Grand Total:
              </span>
              <span className="font-mono text-amber-400">${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <button
          id="btn-dismiss-receipt"
          onClick={handleCompleteAndClear}
          className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-sans text-xs font-bold rounded-xl transition-all shadow-md active:scale-95"
        >
          Return to Cellular Store
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-form-container" className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <button
        id="btn-back-to-cart"
        onClick={onClose}
        className="mb-6 flex items-center gap-1.5 text-zinc-400 hover:text-stone-200 text-xs font-semibold font-sans uppercase tracking-wider cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" /> Go Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Checkout Inputs (7/12 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
          <div className="flex items-center gap-2 pb-4 border-b border-zinc-800/80">
            <CreditCard className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-sans font-extrabold text-stone-100">
              1. Delivery & Billing Address
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="checkout-name" className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                Full Sourcing Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                placeholder="e.g. Azizullah Tareen"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-zinc-950 text-stone-200 border border-zinc-800 focus:outline-none focus:border-emerald-500/50 rounded-xl px-4.5 py-3 text-xs md:text-sm font-sans"
              />
            </div>

            <div>
              <label htmlFor="checkout-email" className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                Contact Email *
              </label>
              <input
                id="checkout-email"
                type="email"
                required
                placeholder="e.g. name@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-950 text-stone-200 border border-zinc-800 focus:outline-none focus:border-emerald-500/50 rounded-xl px-4.5 py-3 text-xs md:text-sm font-sans"
              />
            </div>

            <div>
              <label htmlFor="checkout-address" className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                Physical Address *
              </label>
              <input
                id="checkout-address"
                type="text"
                required
                placeholder="e.g. 104 Botanical Way"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-zinc-950 text-stone-200 border border-zinc-800 focus:outline-none focus:border-emerald-500/50 rounded-xl px-4.5 py-3 text-xs md:text-sm font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-city" className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                  City *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  required
                  placeholder="e.g. Sacramento"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-zinc-950 text-stone-200 border border-zinc-800 focus:outline-none focus:border-emerald-500/50 rounded-xl px-4.5 py-3 text-xs md:text-sm font-sans"
                />
              </div>
              <div>
                <label htmlFor="checkout-zip" className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
                  Postal Zip Code *
                </label>
                <input
                  id="checkout-zip"
                  type="text"
                  required
                  placeholder="e.g. 95814"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="w-full bg-zinc-950 text-stone-200 border border-zinc-800 focus:outline-none focus:border-emerald-500/50 rounded-xl px-4.5 py-3 text-xs md:text-sm font-sans"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/80">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-3">
              Shipping Mode Selection
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => setShippingMethod("standard")}
                className={`p-4 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 bg-zinc-950/40 hover:border-zinc-700 ${
                  shippingMethod === "standard" ? "border-emerald-500/50 bg-zinc-800" : "border-zinc-800"
                }`}
              >
                <input
                  id="shipping-standard"
                  type="radio"
                  checked={shippingMethod === "standard"}
                  onChange={() => setShippingMethod("standard")}
                  className="mt-1 accent-emerald-500"
                />
                <div>
                  <span className="block text-xs font-bold text-stone-200 font-sans">Alkaline Ground ($4.99)</span>
                  <span className="block text-[10px] text-zinc-500 font-sans mt-0.5">Delivered in 3 to 5 business days.</span>
                </div>
              </div>

              <div 
                onClick={() => setShippingMethod("express")}
                className={`p-4 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 bg-zinc-950/40 hover:border-zinc-700 ${
                  shippingMethod === "express" ? "border-emerald-500/50 bg-zinc-800" : "border-zinc-800"
                }`}
              >
                <input
                  id="shipping-express"
                  type="radio"
                  checked={shippingMethod === "express"}
                  onChange={() => setShippingMethod("express")}
                  className="mt-1 accent-emerald-500"
                />
                <div>
                  <span className="block text-xs font-bold text-stone-200 font-sans">Therapeutic Priority ($14.99)</span>
                  <span className="block text-[10px] text-zinc-500 font-sans mt-0.5">Dispatched fully chilled in 1 to 2 days.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/80">
            <div className="p-4 rounded-xl bg-zinc-950/60 border border-zinc-800 flex items-start gap-3 text-zinc-500">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              <p className="text-[10px] font-mono leading-relaxed uppercase">
                End-To-End Encrypted: Your checkout transmission uses TLS 1.3 encryption. H4Herbs guarantees 100% security against malicious intervention.
              </p>
            </div>
          </div>

          <button
            id="btn-complete-order"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-sans text-sm font-extrabold rounded-xl transition-all tracking-wide shadow-lg hover:shadow-emerald-950 flex items-center justify-center gap-1.5 focus:outline-none disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Encrypting transaction...
              </>
            ) : (
              <>
                Confirm and Release Sourcing Plan <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Right Column: Order Recalculator (5/12 cols) */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl sticky top-24">
          <div className="flex items-center gap-1.5 pb-4 border-b border-zinc-800/80">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-sans font-extrabold text-stone-100">
              2. Compound Invoice Breakdown
            </h3>
          </div>

          <div className="space-y-4 max-h-60 overflow-y-auto">
            {cart.map((item, idx) => {
              const capIdx = item.product.sizes.indexOf(item.selectedSize);
              const price = capIdx === 1 ? Math.round(item.product.price * 1.7 * 100) / 100 : item.product.price;
              
              return (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-200 line-clamp-1 font-sans">{item.product.name}</p>
                    <p className="text-[10px] text-zinc-500 mt-0.5 font-mono">{item.selectedSize} • Qty {item.quantity}</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-stone-300 shrink-0">
                    ${(price * item.quantity).toFixed(2)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="border-t border-zinc-800 pt-4 space-y-2.5 text-xs text-zinc-400 font-sans">
            <div className="flex justify-between">
              <span>Bio-Cellular Value subtotal:</span>
              <span className="font-mono text-zinc-300">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Selected Alkaline Courier:</span>
              <span className="font-mono text-zinc-300">
                {shippingMethod === "express" ? "Priority Express ($14.99)" : "Alkaline Standard ($4.99)"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Taxes & Care Duties:</span>
              <span className="font-mono text-zinc-300">${taxCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-800/80 pt-4 text-sm font-bold text-stone-100">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
                Durable Grand Total:
              </span>
              <span className="font-mono text-amber-400 text-base">${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
