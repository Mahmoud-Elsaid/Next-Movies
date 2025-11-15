"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Comments() {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState({ name: "", comment: "" });
    const [editMode, setEditMode] = useState(false);
    const [editId, setEditId] = useState(null);

    function fetchComments() {
        fetch("/api/comments")
        .then((res) => res.json())
        .then((data) => setComments(data));
    }

    useEffect(() => {
        fetchComments();
    }, []);

    function removeComment(id) {
        fetch(`/api/comments/${id}`, { method: "DELETE" })
        .then((res) => res.json())
        .then((data) => setComments(data));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (editMode) 
        {
            fetch(`/api/comments/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newComment),
            })
            .then((res) => res.json())
            .then((data) => {
                setComments(data);
                setNewComment({ name: "", comment: "" });
                setEditMode(false);
                setEditId(null);
            });
        } 
        else
        {
            fetch("/api/comments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newComment),
            })
            .then((res) => res.json())
            .then((data) => {
                setComments(data);
                setNewComment({ name: "", comment: "" });
            });
        }
    }

    function handleEdit(comment) {
        setNewComment({
            name: comment.name,
            comment: comment.comment,
        });
        setEditMode(true);
        setEditId(comment.id);
    }

    return (
        <div className="container">
            <div className="my-5 text-center">
                <h1 className="text-white my-5">Comments Page</h1>

                <form onSubmit={handleSubmit} className="w-50 mx-auto mb-5 text-start">
                    
                    <label className="my-3 text-white" htmlFor="name">Enter Your Name</label>
                    <input id="name" type="text" className="form-control p-2 mb-3" value={newComment.name} onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}/>

                    <label className="my-3 text-white" htmlFor="comment">Enter Your Comment</label>
                    <input id="comment" type="text" className="form-control p-2 mb-3" value={newComment.comment} onChange={(e) => setNewComment({ ...newComment, comment: e.target.value })}/>

                    <button type="submit" className="btn btn-primary mt-3">
                        {editMode ? "Update Comment" : "Add Comment"}
                    </button>
                </form>

                <div className="row">
                    {comments.map((comment) => (
                        <div key={comment.id} className="col-md-4 p-4 text-white">
                            <div className="shadow-lg p-4 rounded-4 bg-dark">
                                <Link href={`/comments/${comment.id}`} className="text-white text-decoration-none">
                                    <h3>{comment.name}</h3>
                                    <p>{comment.comment}</p>
                                    <p>{comment.date}</p>
                                </Link>

                                <div className="d-flex justify-content-between mt-3">
                                    <button onClick={() => removeComment(comment.id)} className="btn btn-danger">
                                        Remove
                                    </button>

                                    <button onClick={() => handleEdit(comment)} className="btn btn-warning text-white">
                                        Edit
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
