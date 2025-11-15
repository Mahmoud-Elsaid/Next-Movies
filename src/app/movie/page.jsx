import Link from "next/link";
import Section from '../../Components/card';




export default async function MoviesPage() {

const staticImgUrl ="https://image.tmdb.org/t/p/original"

    async function getMovies(type) {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=d03f158339beceac9f5d36bc0cd52a53&language=en-US`, 
            
        );
        const data = await res.json()
        return data.results
    }

    const [nowPlaying, popular, topRated, upcoming] = await Promise.all([
        getMovies("now_playing"),
        getMovies("popular"),
        getMovies("top_rated"),
        getMovies("upcoming")
    ])


    return (
        <div className="container py-5">

            <h2 className='text-danger my-5 display-3 fw-bold text-center'>Movies</h2>

            
            <Section title="Now Playing" items={nowPlaying} staticImgUrl={staticImgUrl} mediaType="movie"/>

            <hr />

            <Section title="Popular" items={popular} staticImgUrl={staticImgUrl} mediaType="movie"/>

            <hr />

            <Section title="Top Rated" items={topRated} staticImgUrl={staticImgUrl} mediaType="movie"/>

            <hr />

            <Section title="Upcoming" items={upcoming} staticImgUrl={staticImgUrl} mediaType="movie"/>


            <hr />

            

        </div>
    )
}
