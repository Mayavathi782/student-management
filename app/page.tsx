"use client";

import { useState } from "react";
import Header from "./components/Header";
import BookCard from "./components/BookCard";
import SearchBooks from "./components/SearchBooks";
import Footer from "./components/Footer";

export default function Home() {
  const [search, setSearch] = useState("");

  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Development",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Fiction",
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Finance",
    },
    {
      id: 4,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      category: "Finance",
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <Header />

      {/* HERO */}
      <section className="hero">
        <div>
          <p className="small-title">
            WELCOME TO BOOKNEST
          </p>

          <h1>
            Find Your Next
            <span>Favorite Book</span>
          </h1>

          <p className="hero-text">
            Explore a collection of inspiring, educational
            and entertaining books all in one place.
          </p>

          <button className="explore-button">
            Explore Books →
          </button>
        </div>

        <div className="hero-book">
          📚
        </div>
      </section>

      {/* LIBRARY */}
      <section className="library">

        <div className="section-heading">
          <div>
            <p className="small-title">
              OUR COLLECTION
            </p>

            <h2>
              Popular Books
            </h2>
          </div>

          <p>
            Explore books loved by readers
          </p>
        </div>

        {/* SEARCH */}
        <SearchBooks
          search={search}
          setSearch={setSearch}
        />

        {/* BOOKS */}
        <div className="book-grid">

          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
              />
            ))
          ) : (
            <p className="no-books">
              📚 No books found
            </p>
          )}

        </div>

      </section>

      <Footer />
    </main>
  );
}