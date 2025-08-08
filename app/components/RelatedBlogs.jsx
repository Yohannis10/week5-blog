
import { useEffect, useState } from "react";

const RelatedBlogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div className="mt-10 bg-gray-100 p-6 rounded max-w-xl">
      <h2 className="text-xl font-bold text-blue-900 mb-4">Related Blogs</h2>
      {blogs.map(blog => (
        <div key={blog.id} className="bg-white p-4 rounded border-l-4 border-green-500 mb-2">
          <h4 className="text-blue-700 font-semibold">{blog.title}</h4>
          <p className="text-sm text-gray-700">{blog.body}</p>
        </div>
      ))}
    </div>
  );
};

export default RelatedBlogs;
