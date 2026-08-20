export const BookCard = ({ title, isRead }) => {
  return (
    <div className="glass-surface rounded p-6 flex items-center justify-between">
      <h3 className="font-headline italic text-on-surface text-lg">
        {title}
      </h3>

      {isRead && (
        <span className="text-primary border border-primary rounded w-7 h-7 flex items-center justify-center glow-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      )}
    </div>
  );
}