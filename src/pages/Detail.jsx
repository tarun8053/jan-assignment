import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Detail() {
  const { id } = useParams();
  const post = useSelector((s) =>
    s.posts.data.find((p) => p.id === Number(id))
  );

  if (!post) return <h2>Post not found</h2>;

  return (
    <div className="detail">
      <img src={`https://picsum.photos/400?random=${post.id}`} />

      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <h4>User ID: {post.userId}</h4>
    </div>
  );
}
