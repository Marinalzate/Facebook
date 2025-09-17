import { useState } from "react";

function CommentForm({ onSubmit, parentId = null }) {
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() === "") return;
    onSubmit(comment, parentId);
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-2">
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Escribe un comentario..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit" className="btn btn-primary btn-sm">
        Comentar
      </button>
    </form>
  );
}

export default CommentForm;

