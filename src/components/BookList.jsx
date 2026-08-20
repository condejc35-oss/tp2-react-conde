import { books } from "../data/books";
import { BookCard } from "./BookCard";

export const BookList = () => {
  return (
    <section className="px-4 sm:px-16 py-16 bg-surface">
      <h2 className="font-display uppercase text-primary text-2xl tracking-[0.1em] text-center mb-10">
        Leídos de la Trilogía
      </h2>

      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        {books.map((book) => (
          <BookCard key={book.id} title={book.title} isRead={book.isRead} />
        ))}
      </div>
    </section>
  );
}