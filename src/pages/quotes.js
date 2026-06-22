import { useEffect } from "react";
import { toast } from "react-toastify";

export async function getServerSideProps() {
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    const initialQuote = await res.json();
    return { props: { initialQuote } };
  } catch (err) {
    console.error("Error fetching initial quote:", err);
    return { props: { initialQuote: null } };
  }
}

export default function QuotesPage({ initialQuote }) {
  useEffect(() => {
    if (initialQuote && initialQuote.quote) {
      toast(`${initialQuote.quote} - ${initialQuote.author}`);
    }

    const interval = setInterval(async () => {
      try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        const newQuote = await res.json();
        if (newQuote && newQuote.quote) {
          toast(`${newQuote.quote} - ${newQuote.author}`);
        }
      } catch (err) {
        console.error("Failed to fetch next quote:", err);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [initialQuote]);

  return (
    <div className="container py-5">
      <h1>Random Quotes</h1>
    </div>
  );
}
