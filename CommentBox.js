import React, { useState } from "react";

const CommentBox = ({ comments, onAddComment }) => {
  const [commentText, setCommentText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText("");
  };

  return (
    <div className="bg-gray-50 rounded p-4 mt-4 shadow-inner">
      <div className="mb-2">
        {comments.map((c, idx) => (
          <div key={idx} className="text-sm mb-1 border-b pb-1">
            <span className="font-semibold">{c.user}: </span>
            <span>{c.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-grow p-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
        >
          Comment
        </button>
      </form>
    </div>
  );
};

export default CommentBox;