
import { useState } from "react";
import CommentForm from "./commentform.jsx";
import ListComments from "./listcomments.jsx";

function Post() {
  const [comments, setComments] = useState([]);
  const [likes, setLikes] = useState(61000);
  const [shares, setShares] = useState(22000);

  const addComment = (text, parentId = null) => {
    const newComment = {
      id: uuidv4(),
      text,
      parentId,
      replies: []
    };

    if (!parentId) {
      setComments([...comments, newComment]);
    } else {
      setComments(
        comments.map((c) =>
          c.id === parentId ? { ...c, replies: [...c.replies, newComment] } : c
        )
      );
    }
  };

  const handleLike = () => setLikes(likes + 1);
  const handleShare = () => setShares(shares + 1);

  return (
    <div className="card my-4 shadow-sm">
      <div className="card-body p-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="d-flex align-items-center">
            <img
              src="https://i.pravatar.cc/40"
              alt="avatar"
              className="rounded-circle me-2"
            />
            <div>
              <h6 className="mb-0 fw-bold">La Foka</h6>
              <small className="text-muted">18 h · 🌍</small>
            </div>
          </div>
          <button className="btn btn-light btn-sm">⋮</button>
        </div>

        <p>
          Si no lloraste con alguna de estas películas es porque no tienes
          corazón 😢
        </p>

        <div className="row g-1">
          <div className="col-6">
            <img
              src="https://picsum.photos/300/200?1"
              className="img-fluid rounded"
              alt="post-img"
            />
          </div>
          <div className="col-6">
            <img
              src="https://picsum.photos/300/200?2"
              className="img-fluid rounded"
              alt="post-img"
            />
          </div>
          <div className="col-6">
            <img
              src="https://picsum.photos/300/200?3"
              className="img-fluid rounded"
              alt="post-img"
            />
          </div>
          <div className="col-6">
            <img
              src="https://picsum.photos/300/200?4"
              className="img-fluid rounded"
              alt="post-img"
            />
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center my-2 text-muted">
          <div>👍 ❤️ 😮 {likes.toLocaleString()}</div>
          <div>{comments.length} comentarios · {shares.toLocaleString()} compartidos</div>
        </div>

        <hr className="my-1" />

        <div className="d-flex justify-content-around">
          <button className="btn btn-light btn-sm w-100" onClick={handleLike}>
            👍 Me gusta
          </button>
          <button className="btn btn-light btn-sm w-100">
            💬 Comentar
          </button>
          <button className="btn btn-light btn-sm w-100" onClick={handleShare}>
            ↗️ Compartir
          </button>
        </div>

        <ListComments comments={comments} addComment={addComment} />

        <CommentForm onSubmit={addComment} />
      </div>
    </div>
  );
}

export default Post;
