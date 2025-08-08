
const CommentSection = ({ comments }) => (
  <div className="mt-10 bg-blue-50 p-6 rounded w-full">
    <h3 className="text-lg font-bold mb-4">Comments:</h3>
    {comments.map((c, i) => (
      <div key={i} className="bg-white p-4 rounded border-l-4 border-orange-1000 mb-2">
        <strong>{c.name}</strong> <em>({c.email})</em>
        <p>{c.comment}</p>
      </div>
    ))}
  </div>
);

export default CommentSection;
