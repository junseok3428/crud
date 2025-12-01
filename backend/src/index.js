const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

// 간단한 메모리 DB
let posts = [
  { id: 1, title: "첫 번째 글", content: "내용입니다." },
];

// 전체 조회
app.get("/posts", (req, res) => {
  res.json(posts);
});

// 글 작성
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  const newPost = {
    id: Date.now(),
    title,
    content,
  };
  posts.push(newPost);
  res.json({ message: "created", post: newPost });
});

// 글 수정
app.put("/posts/:id", (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const idx = posts.findIndex((p) => p.id == id);
  if (idx === -1) return res.status(404).json({ error: "not found" });

  posts[idx] = { id: Number(id), title, content };
  res.json({ message: "updated", post: posts[idx] });
});

// 글 삭제
app.delete("/posts/:id", (req, res) => {
  const { id } = req.params;
  posts = posts.filter((p) => p.id != id);
  res.json({ message: "deleted" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
