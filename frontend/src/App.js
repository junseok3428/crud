import { useEffect, useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // 전체 조회
  const fetchPosts = () => {
    fetch("http://localhost:8080/posts")
      .then((res) => res.json())
      .then(setPosts);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 글 작성
  const createPost = () => {
    fetch("http://localhost:8080/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    }).then(() => {
      setTitle("");
      setContent("");
      fetchPosts();
    });
  };

  // 글 삭제
  const deletePost = (id) => {
    fetch(`http://localhost:8080/posts/${id}`, {
      method: "DELETE",
    }).then(fetchPosts);
  };

  // 글 수정
  const updatePost = () => {
    fetch(`http://localhost:8080/posts/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, content: editContent }),
    }).then(() => {
      setEditId(null);
      fetchPosts();
    });
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>📌 게시판</h1>

      {/* 글 작성 */}
      <div style={{ marginTop: 20 }}>
        <h3>글 작성</h3>
        <input
          placeholder="제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <textarea
          placeholder="내용"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <br /><br />
        <button onClick={createPost}>작성</button>
      </div>

      <hr />

      {/* 글 목록 */}
      <h3>글 목록</h3>
      {posts.map((post) => (
        <div key={post.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <h4>{post.title}</h4>
          <p>{post.content}</p>

          <button onClick={() => deletePost(post.id)}>삭제</button>
          <button onClick={() => {
            setEditId(post.id);
            setEditTitle(post.title);
            setEditContent(post.content);
          }}>수정</button>
        </div>
      ))}

      {/* 수정 모달 */}
      {editId && (
        <div style={{ padding: 20, background: "#eee", marginTop: 20 }}>
          <h3>수정하기</h3>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <br /><br />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
          />
          <br /><br />
          <button onClick={updatePost}>저장</button>
          <button onClick={() => setEditId(null)}>취소</button>
        </div>
      )}
    </div>
  );
}

export default App;
