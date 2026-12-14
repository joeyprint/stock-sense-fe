type RecentSearchesProps = { recent: string[]; onPick: (symbol: string) => void };

/** Tickers opened lately: tap one to search it again. */
export function RecentSearches({ recent, onPick }: RecentSearchesProps) {
  if (recent.length === 0) return null;
  return (
    <section aria-labelledby="recent-searches">
      <h2 id="recent-searches" className="text-cap font-bold text-muted-foreground">
        ค้นหาล่าสุด
      </h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {recent.map((symbol) => (
          <li key={symbol}>
            <button
              type="button"
              onClick={() => onPick(symbol)}
              className="tap-target h-10 cursor-pointer rounded-full bg-primary-100 px-4 text-small font-bold text-primary-800 hover:bg-primary-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
            >
              {symbol}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
