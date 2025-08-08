
  'use client';
import { use } from 'react';
 import CommentForm from '../components/CommentForm'; // Adjust the path as needed
// ...existing code...
export default function() {
  // Example addComment function
  const addComment = (comment: string) => {
    // Handle the comment (e.g., send to server or update state)
    console.log('New comment:', comment);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <p className="bg-amber-200 font-bold">This is the comment page content.</p>
      <CommentForm addComment={addComment} />
    </div>
  );
}
// ...existing code...