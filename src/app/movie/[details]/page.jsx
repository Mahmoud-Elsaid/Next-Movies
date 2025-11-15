"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export default function Page() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const { details: movieId } = useParams();

    const [movieDetails, setMovieDetails] = useState({});
    const staticImgUrl = "https://image.tmdb.org/t/p/original";

    useEffect(() => {
        if (status === "unauthenticated") {
        router.push("/login");
        }
    }, [status]);

    async function getMovieDetails(id) {
        const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=d03f158339beceac9f5d36bc0cd52a53&language=en-US`
    );

    const data = await res.json();
    setMovieDetails(data);
}

    useEffect(() => {
        if (movieId) getMovieDetails(movieId);
    }, [movieId]);

    return (
        <div className="container my-5">
        <div className="row">

            <div className="col-md-6">
            {movieDetails.backdrop_path ? (
                <img className="w-100" src={staticImgUrl + movieDetails.backdrop_path} alt="Movie Poster"/>
            ) : (
                <h1>Movie poster not available</h1>
            )}
            </div>

            <div className="col-md-6 mt-4 ps-5 text-white">
            <h2 className="my-4">{movieDetails.title}</h2>

            <div className="my-3">
                {(movieDetails.genres || []).slice(0, 3).map((g) => (
                <button key={g.id} className="mx-2 btn btn-warning">
                    {g.name}
                </button>
                ))}
            </div>

            <h5 className="my-3">Vote: {movieDetails.vote_average}</h5>
            <h5 className="my-3">Vote count: {movieDetails.vote_count}</h5>
            <h5 className="my-3">Popularity: {movieDetails.popularity}</h5>
            <h5 className="my-3">Release date: {movieDetails.release_date}</h5>

            <p className="my-4">{movieDetails.overview}</p>
            </div>
        </div>
        </div>
    );
}
