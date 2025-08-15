import { postData } from "../raw-data/post-data";
import React, { useState } from "react";

function Posts() {
  const [posts, setPosts] = useState(postData);

  const handleLike = (id) => {
    const updatedPosts = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    );
    setPosts(updatedPosts);
  };

  const handleDisLike = (id) => {
    const updatedPosts = posts.map((p) =>
      p.id === id ? { ...p, likes: Math.max(p.likes - 1,0) } : p
    );
    setPosts(updatedPosts);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {posts.map((item) => (
          <div className="post-item" key={item.id}>
            <div className="post-header">
              <h2>{item.title}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{item.likes}</span>
              </div>
            </div>
            <p className="post-content">{item.content}</p>
            <div className="post-actions">
              <button
                className="like-button"
                onClick={() => handleLike(item.id)}
              >
                Like
              </button>
              <button
                className="dislike-button"
                onClick={() => handleDisLike(item.id)}
              >
                Dislike
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
