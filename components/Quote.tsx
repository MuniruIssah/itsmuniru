import { QuoteIcon } from "lucide-react"; // You can use any icon set you prefer

type QuoteData = { q: string; a: string };

const FALLBACK: QuoteData = {
  q: "Simplicity is the soul of efficiency.",
  a: "Austin Freeman",
};

const getQuote = async (): Promise<QuoteData> => {
  try {
    // Cached for an hour rather than no-store: an uncached fetch here made
    // every post page dynamic and put a third-party round trip in front of
    // each navigation.
    const response = await fetch("https://zenquotes.io/api/random", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) return FALLBACK;

    const quotes: QuoteData[] = await response.json();
    return quotes?.[0]?.q ? quotes[0] : FALLBACK;
  } catch {
    return FALLBACK;
  }
};

const Quote = async () => {
  const currentQuote = await getQuote();

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 rounded-xl shadow-2xl border border-neutral-800 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 text-white relative">
      <QuoteIcon className="absolute -top-5 left-4 w-10 h-10 text-white/30" />
      <p className="text-lg font-semibold leading-relaxed mb-4">
        {currentQuote.q}
      </p>
      <span className="block text-right text-sm opacity-90">
        — {currentQuote.a}
      </span>
    </div>
  );
};

export default Quote;
