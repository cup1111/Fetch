const FETCH_QUOTE_URL = "https://www.fetchpet.com.au/";

export default function CTASection({ show = true }: { show?: boolean }) {
  if (!show) return null;

  return (
    <section className="max-w-xl mx-auto px-4 py-8 text-center">
      <a
        href={FETCH_QUOTE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-8 py-3.5 text-base font-semibold text-white shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
      >
        See how Fetch covers this
        <span aria-hidden>→</span>
      </a>
      <p className="text-sm text-gray-500 mt-3">
        Get a Fetch quote — 2 mins →
      </p>
    </section>
  );
}
