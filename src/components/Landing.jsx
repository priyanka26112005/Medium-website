import React from "react";
import { useNavigate } from "react-router-dom";

function Landing({ blogs }) {
  const navigate = useNavigate();

  return (
    <div className="mt-8">
      {blogs.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No blogs yet. Click <span className="font-semibold">"Create"</span> to add one.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer transition"
              onClick={() => navigate(`/blog/${index}`)}
            >
              <h2 className="text-xl font-bold text-gray-800">{blog.title}</h2>
              <p className="text-sm text-gray-500">By {blog.author}</p>
              <p className="mt-3 text-gray-700 line-clamp-3">{blog.content}</p>
               
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Landing;
