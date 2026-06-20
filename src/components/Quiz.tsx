import React, { useState } from "react";
import { Sparkles, ArrowRight, RefreshCw, ShoppingBag, ArrowLeft, Star, FlaskConical, Heart } from "lucide-react";
import { QUIZ_QUESTIONS, PRODUCTS } from "../data";
import { Product } from "../types";

interface QuizProps {
  onAddToCart: (product: Product, size: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function Quiz({ onAddToCart, setActiveTab }: QuizProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [scores, setScores] = useState<{ [category: string]: number }>({
    immunity: 0,
    vitality: 0,
    cellular: 0,
    teas: 0,
  });
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIdx];

  const handleSelectOption = (categoryWeights: { [category: string]: number }) => {
    // Update category weights scoreboard
    const newScores = { ...scores };
    Object.keys(categoryWeights).forEach((cat) => {
      newScores[cat] = (newScores[cat] || 0) + categoryWeights[cat];
    });
    setScores(newScores);

    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Calculate overall winner and matched product
      let winningCategory = "cellular"; // Default
      let highestScore = -1;

      Object.keys(newScores).forEach((cat) => {
        if (newScores[cat] > highestScore) {
          highestScore = newScores[cat];
          winningCategory = cat;
        }
      });

      // Match corresponding featured or standard product for the winning category
      const matched =
        PRODUCTS.find((p) => p.category === winningCategory && p.featured) ||
        PRODUCTS.find((p) => p.category === winningCategory) ||
        PRODUCTS[0];

      setRecommendedProduct(matched);
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setScores({ immunity: 0, vitality: 0, cellular: 0, teas: 0 });
    setQuizFinished(false);
    setRecommendedProduct(null);
  };

  return (
    <div id="wellness-quiz-section" className="max-w-3xl mx-auto px-4 py-8">
      {!quizFinished ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Progress Indicator */}
          <div className="flex justify-between items-center mb-8">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase">
              Bio-Cellular Assessment State
            </span>
            <span className="text-xs font-mono text-zinc-500 font-bold">
              {currentQuestionIdx + 1} of {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="w-full bg-zinc-950 rounded-full h-1.5 mb-8">
            <div
              className="bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>

          <div className="mb-8" id={`question-block-${currentQuestionIdx}`}>
            <h2 className="text-xl md:text-2xl font-sans font-extrabold text-stone-100 leading-snug tracking-tight">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="space-y-3.5" id="options-container">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                id={`option-btn-${idx}`}
                onClick={() => handleSelectOption(option.categoryWeights)}
                className="w-full text-left p-4 md:p-5 rounded-2xl bg-zinc-950/45 hover:bg-zinc-800/60 border border-zinc-800/80 hover:border-emerald-500/40 text-stone-200 transition-all duration-200 group flex items-center justify-between"
              >
                <span className="text-xs md:text-sm font-sans font-medium pr-4 leading-relaxed">
                  {option.text}
                </span>
                <span className="w-7 h-7 rounded-full bg-zinc-900 border border-zinc-700 font-mono text-xs text-zinc-500 group-hover:bg-emerald-500 group-hover:text-zinc-950 flex items-center justify-center shrink-0 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-800/50 flex justify-between items-center text-[10px] text-zinc-500 font-mono uppercase">
            <span>Powered by H4Herbs Analytical Advisor</span>
            {currentQuestionIdx > 0 && (
              <button
                id="prev-question-btn"
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
                className="text-zinc-400 hover:text-stone-100 flex items-center gap-1 cursor-pointer transition-all uppercase tracking-wide font-extrabold"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous Question
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results Section Results */
        <div className="bg-zinc-900 border border-zinc-800/90 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden animate-fade-in" id="quiz-results">
          {/* Subtle gold gradient background accent */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center mb-8">
            <div className="inline-flex p-3.5 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-2xl shadow-lg shadow-emerald-900/20 mb-4 animate-bounce">
              <Sparkles className="w-6 h-6 text-zinc-950 fill-zinc-950" />
            </div>
            <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-[#f5f5f4] tracking-tight">
              Your Cellular Sourcing Match
            </h2>
            <p className="text-sm text-zinc-400 mt-2 font-mono">
              Aligned with your biological system feedback, we recommend:
            </p>
          </div>

          {recommendedProduct && (
            <div 
              id={`recommended-product-${recommendedProduct.id}`}
              className="mt-6 bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              {/* Product Thumbnail Thumbnail */}
              <div className="md:col-span-4 aspect-square rounded-xl bg-zinc-900 overflow-hidden border border-zinc-800 self-start">
                <img
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Core Core Details */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-800">
                    Category Match: {recommendedProduct.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-sans font-bold text-stone-100 tracking-tight mt-3">
                    {recommendedProduct.name}
                  </h3>
                  <p className="text-xs text-zinc-400 italic mt-0.5 font-medium">
                    {recommendedProduct.subtitle}
                  </p>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {recommendedProduct.description}
                </p>

                {/* Benefits Badges */}
                <div className="space-y-1.5 pt-1">
                  {recommendedProduct.benefits.slice(0, 3).map((benefit, idx) => (
                    <div key={idx} className="flex gap-2 items-center text-xs text-zinc-300 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Buy / CTA Actions */}
                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest leading-none">Starting from</span>
                    <span className="text-lg font-mono font-bold text-stone-100 mt-1">
                      ${recommendedProduct.price.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      id="quiz-add-to-cart"
                      onClick={() => onAddToCart(recommendedProduct, recommendedProduct.sizes[0])}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 font-sans text-xs font-bold hover:bg-emerald-400 transition-all shadow-md active:scale-95 shadow-emerald-950/20"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add to basket
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reset button button */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center">
            <button
              id="quiz-retake-btn"
              onClick={resetQuiz}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 text-zinc-400 hover:text-[#fff] hover:bg-zinc-800 text-xs font-semibold font-sans border border-zinc-800 transition-all"
            >
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
              Retake Biological Test
            </button>

            <button
              id="results-store-btn"
              onClick={() => setActiveTab("store")}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 text-amber-400 hover:text-[#fff] hover:bg-zinc-750 text-xs font-semibold font-sans border border-zinc-700 transition-all"
            >
              Browse All Supplements
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
