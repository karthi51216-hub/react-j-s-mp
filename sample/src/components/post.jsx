import React from "react";
import { useParams } from "react-router-dom";

const posts = [
  { id: 1, title: "React Basics", content: "This post explains React basics..." },
  { id: 2, title: "Routing in React", content: "This post explains routing in React..." },
  { id: 3, title: "State Management", content: "This post explains state management..." }
];

function Post() {
  const { id } = useParams();
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    return <h2>Post not found!</h2>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}

export default Post;

