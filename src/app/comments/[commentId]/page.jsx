
"use client"


import Link from 'next/link';
import { useParams } from 'next/navigation';
import {  useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'

export default function CommentsDetails() {

    const [Comment, setComment] = useState({})

    let {commentId} =  useParams();
    console.log(commentId);

    function fetchCommentDetails() {
        fetch(`/api/comments/${commentId}`)
        .then((res) => res.json())  
        .then((data) => {
            setComment(data);
        })
        .catch((error) => {
            console.error("Error fetching comment details:", error);
        });
        
    }

    useEffect(() => {
        fetchCommentDetails();
    }, [commentId]);


    const Router = useRouter();

    function removeComment(id) {
        fetch(`/api/comments/${id}`, {
            method: 'DELETE',
        })
        Router.push('/comments');
        
    }


    return (
        <div className="container d-flex justify-content-center">
            <div className=' text-white my-5 '>
            <h2 className=' text-center'> Comment details</h2>

            <div className=' shadow-lg p-4 rounded-4 d-inline-block my-5 bg-dark'>
                <p> <span className='  fw-bold text-success'>Name :</span> {Comment.name}</p>
                <p>  <span className='  fw-bold text-success'>Comment :</span>  {Comment.comment}</p>
                <p>  <span className='  fw-bold text-success'>Date :</span>  {Comment.date}</p>
                
                <div className=' mt-4 d-flex justify-content-between mx-3'>
                        <Link href="/comments" className=' btn btn-secondary  text-white'>Back to comments</Link>
                        <button onClick={()=>removeComment(Comment.id)} className=' mx-5 px-4 btn btn-danger'>Delete</button>
                        <button className='px-4 btn btn-primary'>Edit</button>
                </div>
            </div>

        </div>
        </div>
    )
}
