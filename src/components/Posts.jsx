import { useState } from "react";
import { postData } from "../raw-data/post-data"



function Posts() {
  const [post, setPost] = useState(postData); //เพื่อ “re-render เลยใส่ postData *ย้ำๆ

  const handleLike = (index) => {
    setPost((likePost) => likePost.map((post) =>
      post.id === index ? { ...post, likes: post.likes++ } : post))
  }

  const handleDislike = (index) => {
    setPost((disLikePost) => disLikePost.map((post) =>
      post.id === index ? { ...post, likes: Math.max(post.likes--, 0) } : post)) //ใช่ Math.max ไม่ให้มันลดต่ำกว่า 0
  }

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">

        {post.map((post) => (
          <div class="post-item" key={post.id}>
            <div class="post-header">
              <h2>{post.title}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{post.likes}</span>
              </div>
            </div>
            <p class="post-content">
              {post.content}
            </p>
            <div class="post-actions">
              <button
                class="like-button"
                onClick={() => handleLike(post.id)}
              >
                Like
              </button>
              <button
                class="dislike-button"
                onClick={() => handleDislike(post.id)}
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
