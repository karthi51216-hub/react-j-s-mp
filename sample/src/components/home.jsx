import React from "react";
import { Link } from "react-router-dom";

const posts = [
  { id: 1, title: "React Basics", content: "This post explains React basics..." },
  { id: 2, title: "Routing in React", content: "This post explains routing in React..." },
  { id: 3, title: "State Management", content: "This post explains state management..." }
];

function Home() {
  return (
    <div>
      <h1>Blog Home</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;