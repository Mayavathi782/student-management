import { useState } from "react";

export default function BookCard({ title, author, category }) {
  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
  }

  return (
    <div className="book-card">

      <div className="book-image">
        📖
      </div>

      <div className="book-content">

        <span className="category">
          {category}
        </span>

        <h2>
          {title}
        </h2>

        <p className="author">
          ✍️ {author}
        </p>

        <div className="book-actions">

          <button
            className="like-button"
            onClick={handleLike}
          >
            ❤️ Like {likes}
          </button>

          <button className="view-button">
            View Book
          </button>

        </div>

      </div>

    </div>
  );
}