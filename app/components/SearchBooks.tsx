"use client";

type SearchBooksProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function SearchBooks({
  search,
  setSearch,
}: SearchBooksProps) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="🔍 Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search && (
        <button
          className="clear-button"
          onClick={() => setSearch("")}
        >
          ✕
        </button>
      )}
    </div>
  );
}