import React from "react";
import { useParams, Link } from "react-router-dom";

function BlogDetails({ blogs }) {
  const { id } = useParams();
  const blog = blogs[id];

  if (!blog) return <p className="mt-6 text-center text-red-500">Blog not found!</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow">
      <h2 className="text-3xl font-bold">{blog.title}</h2>
      <p className="text-gray-500 mt-1">By {blog.author} • {blog.date}</p>
      <p className="mt-6 text-lg text-gray-700">{blog.content}</p>
      <Link to="/" className="block mt-6 text-blue-500 hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}

export default BlogDetails;
