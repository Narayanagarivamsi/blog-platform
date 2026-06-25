const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

// HOME
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../frontend/index.html")
    );
});

// REGISTER
app.post("/api/register", (req, res) => {

    const { name, email, password } = req.body;

    const sql =
        "INSERT INTO users (name,email,password) VALUES (?,?,?)";

    db.query(
        sql,
        [name, email, password],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(400).json({
                    message: "Registration Failed"
                });
            }

            res.json({
                message: "Registration Successful"
            });
        }
    );
});

// LOGIN
app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE email=? AND password=?";

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Server Error"
                });
            }

            if (result.length > 0) {
                return res.json({
                    message: "Login Successful"
                });
            }

            res.status(401).json({
                message: "Invalid Email or Password"
            });
        }
    );
});

// CREATE POST
app.post("/api/posts", (req, res) => {

    const { title, content } = req.body;

    const sql =
        "INSERT INTO posts(title,content) VALUES(?,?)";

    db.query(
        sql,
        [title, content],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Failed to Create Post"
                });
            }

            res.json({
                message: "Post Created Successfully"
            });
        }
    );
});

// GET ALL POSTS
app.get("/api/posts", (req, res) => {

    const sql =
        "SELECT * FROM posts ORDER BY id DESC";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to Fetch Posts"
            });
        }

        res.json(result);
    });
});

// GET SINGLE POST
app.get("/api/posts/:id", (req, res) => {

    const sql =
        "SELECT * FROM posts WHERE id=?";

    db.query(
        sql,
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to Fetch Post"
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "Post Not Found"
                });
            }

            res.json(result[0]);
        }
    );
});

// UPDATE POST
app.put("/api/posts/:id", (req, res) => {

    const { title, content } = req.body;

    const sql =
        "UPDATE posts SET title=?, content=? WHERE id=?";

    db.query(
        sql,
        [title, content, req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to Update Post"
                });
            }

            res.json({
                message: "Post Updated Successfully"
            });
        }
    );
});

// DELETE POST
app.delete("/api/posts/:id", (req, res) => {

    const sql =
        "DELETE FROM posts WHERE id=?";

    db.query(
        sql,
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to Delete Post"
                });
            }

            res.json({
                message: "Post Deleted Successfully"
            });
        }
    );
});

// ADD COMMENT
app.post("/api/comments", (req, res) => {

    const { post_id, comment } = req.body;

    const sql =
        "INSERT INTO comments(post_id, comment) VALUES (?, ?)";

    db.query(
        sql,
        [post_id, comment],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to Add Comment"
                });
            }

            res.json({
                message: "Comment Added Successfully"
            });
        }
    );
});

// GET COMMENTS FOR A POST
app.get("/api/comments/:postId", (req, res) => {

    const sql =
        "SELECT * FROM comments WHERE post_id=? ORDER BY id DESC";

    db.query(
        sql,
        [req.params.postId],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Failed to Load Comments"
                });
            }

            res.json(result);
        }
    );
});

// START SERVER
app.listen(5000, () => {
    console.log("Server running on port 5000");
});