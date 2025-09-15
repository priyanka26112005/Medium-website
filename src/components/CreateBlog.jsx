import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBlog = { title, author, content, date: new Date().toLocaleDateString() };
    setBlogs([...blogs, newBlog]);
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">Create a New Blog</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Blog Title"
          className="w-full border px-4 py-2 rounded focus:outline-none focus:ring focus:border-blue-400"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Author Name"
          className="w-full border px-4 py-2 rounded focus:outline-none focus:ring focus:border-blue-400"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <textarea
          placeholder="Blog Content"
          className="w-full border px-4 py-2 rounded h-40 focus:outline-none focus:ring focus:border-blue-400"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        ></textarea>
        <button
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full transition"
          type="submit"
        >
          Publish Panunga
        </button>
        
      </form>
    </div>
  );
}

export default CreateBlog;
