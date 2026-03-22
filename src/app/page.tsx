"use client";

import { useState } from "react";

export default function Page() {
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState<null | any>(null);

  const books = [
    {
      title: "Introduction to Sociology",
      author: "Anthony Giddens",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
      desc: "Basic concepts of sociology explained in simple language.",
    },
    {
      title: "Sociology",
      author: "John J. Macionis",
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
      desc: "Comprehensive introduction to sociology.",
    },
    {
      title: "The Sociological Imagination",
      author: "C. Wright Mills",
      image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d",
      desc: "Classic book about sociological thinking.",
    },
    {
      title: "Social Theory",
      author: "George Ritzer",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
      desc: "Advanced social theory concepts.",
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="font-sans">

      {/* HEADER */}
      <header className="bg-purple-600 text-white p-4 flex justify-between">
        <h1 className="font-bold text-lg">Sohail Academy</h1>
        <nav className="space-x-4">
          <a href="#books">Books</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="text-center py-10 bg-gray-100">
        <h2 className="text-3xl font-bold mb-2">
          Welcome to Sociology Academy
        </h2>
        <p>Learn Sociology in easy way</p>
      </section>

      {/* SEARCH */}
      <div className="text-center my-6">
        <input
          type="text"
          placeholder="Search Books..."
          className="border p-2 rounded w-72"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* BOOKS */}
      <section
        id="books"
        className="grid md:grid-cols-4 gap-6 px-6 pb-10"
      >
        {filteredBooks.map((book, index) => (
          <div
            key={index}
            className="bg-white shadow rounded overflow-hidden hover:scale-105 transition"
          >
            <img
              src={book.image}
              alt={book.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold">{book.title}</h3>
              <p className="text-sm text-gray-600">
                {book.author}
              </p>

              <button
                onClick={() => setSelectedBook(book)}
                className="bg-blue-600 text-white w-full mt-2 p-2 rounded"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* MODAL */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded max-w-md">
            <img
              src={selectedBook.image}
              className="h-40 w-full object-cover mb-4"
            />
            <h2 className="text-xl font-bold">
              {selectedBook.title}
            </h2>
            <p className="text-gray-600">
              {selectedBook.author}
            </p>
            <p className="mt-2">{selectedBook.desc}</p>

            <button
              onClick={() => setSelectedBook(null)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section id="contact" className="text-center py-10 bg-gray-100">
        <h2 className="text-xl mb-4">Contact Us</h2>
        <input placeholder="Name" className="border p-2 m-2" />
        <input placeholder="Email" className="border p-2 m-2" />
        <textarea placeholder="Message" className="border p-2 m-2" />
        <br />
        <button className="bg-blue-600 text-white px-6 py-2 mt-2">
          Send
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-600 text-white text-center p-4">
        © 2026 Sociology Academy All Rights Reserved
      </footer>
    </div>
  );
}