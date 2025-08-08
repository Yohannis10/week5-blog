import { useState } from "react";

const CommentForm = ({ addComment }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: ""
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.comment) {
      addComment(formData);
      setFormData({ name: "", email: "", comment: "" });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-4 max-w-xl">
      <div>
        <label className="font-semibold">Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Abebe"
          className="w-full p-2 border border-gray-300 rounded mt-1"
          required
        />
      </div>

      <div>
        <label className="font-semibold">Email:</label>
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder= "John@example.com"
          className="w-full p-2 border border-gray-300 rounded mt-1"
          required
        />
      </div>

      <div>
        <label className="font-semibold">Comment:</label>
        <input
          type="text"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Write your comment here"
          className="w-full p-2 border border-gray-300 rounded mt-1"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-blue-700 text-white px-4 py-2 rounded hover:opacity-80"
      >
        Submit
      </button>
    </form>
  );
};

export default CommentForm;
