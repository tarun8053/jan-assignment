import { useNavigate } from "react-router-dom";

export default function PostCard({ post }) {

  const navigate = useNavigate();

  const TITLE_LIMIT = 25;
  const BODY_LIMIT = 80;

  const shortTitle =
    post.title.length > TITLE_LIMIT
      ? post.title.slice(0, TITLE_LIMIT) + "..."
      : post.title;

  const shortBody =
    post.body.length > BODY_LIMIT
      ? post.body.slice(0, BODY_LIMIT) + "..."
      : post.body;

  return (
    <div
      className="card"
      onClick={() => navigate(`/item/${post.id}`)}
    >
      <img
        src={`https://picsum.photos/200?random=${post.id}`}
        alt="post"
      />

      <h3>{shortTitle}</h3>

      <p>
        {shortBody}
        {post.body.length > BODY_LIMIT && (
          <span className="read"> Read More</span>
        )}
      </p>

    </div>
  );
}
