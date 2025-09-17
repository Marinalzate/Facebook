import CommentForm from "./commentform.jsx";

function ListComments({ comments, addComment }) {
  return (
    <ul className="list-group mb-3">
      {comments.map((c) => (
        <li key={c.id} className="list-group-item">
          <p>{c.text}</p>
          <button
            className="btn btn-link btn-sm"
            onClick={() => addComment("Respuesta demo", c.id)}
          >
            ↪️ Responder
          </button>
          {c.replies?.length > 0 && (
            <ul className="list-group ms-4 mt-2">
              {c.replies.map((r) => (
                <li key={r.id} className="list-group-item">
                  {r.text}
                </li>
              ))}
            </ul>
          )}

          <CommentForm parentId={c.id} onSubmit={addComment} />
        </li>
      ))}
    </ul>
  );
}

export default ListComments;

