
//ISR


import Section from '../../Components/card';

export default async function Tvshows() {
    const staticImgUrl = "https://image.tmdb.org/t/p/original/";

    async function getTVshows(type) {
        let res = await fetch(`https://api.themoviedb.org/3/tv/${type}?api_key=d03f158339beceac9f5d36bc0cd52a53&language=en-US`,
            { next:{ revalidate: 5 } } 
        );
        let data = await res.json();
        return data.results;
    }

    const [airing_today, on_the_air, popular, top_rated] = await Promise.all([
        getTVshows("airing_today"),
        getTVshows("on_the_air"),
        getTVshows("popular"),
        getTVshows("top_rated"),
    ]);

    return (
        <div className="container">
        <h2 className='text-white my-5 display-1 fw-bold text-center'>Tv Shows</h2>


        <Section title="Now Playing" items={airing_today} staticImgUrl={staticImgUrl} mediaType="tv"/>
        <hr/>

        <Section title="On The Air" items={on_the_air} staticImgUrl={staticImgUrl} mediaType="tv"/>
        <hr/>

        <Section title="Popular" items={popular} staticImgUrl={staticImgUrl} mediaType="tv"/>
        <hr/>

        <Section title="Top Rated" items={top_rated} staticImgUrl={staticImgUrl} mediaType="tv"/>
        <hr/>

        </div>
    )
    }
