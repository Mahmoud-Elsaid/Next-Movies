"use client";

import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Page() {
    const [tvDetails, setTvDetails] = useState({});
    const staticImgUrl = "https://image.tmdb.org/t/p/original";

    const { details: tvId } = useParams();
    console.log("params", tvId);

    async function getTvDetails(id) {
        const res = await fetch(
        `https://api.themoviedb.org/3/tv/${id}?api_key=d03f158339beceac9f5d36bc0cd52a53&language=en-US`
        );
        const data = await res.json();
        console.log(data);
        setTvDetails(data);
    }

    useEffect(() => {
        if (tvId) getTvDetails(tvId);
    }, [tvId]);

    return (
        <>
        <div className="container my-5">
            <div className="row">
            
            <div className="col-md-6">
                {tvDetails.backdrop_path ? (
                <img className="w-100" src={staticImgUrl + tvDetails.backdrop_path} alt="TV Show Poster"/>
                ) : (
                <h1>TV Show poster not available</h1>
                )}
            </div>

            <div className="col-md-6 mt-4 ps-5 text-white">
                <h2 className="my-4">
                {tvDetails.name || tvDetails.original_name}
                </h2>

                <div className="my-3">
                {(tvDetails.genres || []).slice(0, 3).map((g) => (
                    <button key={g.id} className="mx-2 btn btn-warning">
                    {g.name}
                    </button>
                ))}
                </div>

                <h5 className="my-3">Vote: {tvDetails.vote_average}</h5>
                <h5 className="my-3">Vote count: {tvDetails.vote_count}</h5>
                <h5 className="my-3">Popularity: {tvDetails.popularity}</h5>
                <h5 className="my-3">First Air Date: {tvDetails.first_air_date}</h5>

                <p className="my-4">{tvDetails.overview}</p>
            </div>
            </div>
        </div>
        </>
    );
}
