
//SSG


import Link from 'next/link';


export const metadata = {
    title: 'Actors Page SSR Rendering',
    description: 'Actors page description',
  }



export default async function ActorsPage() {
  const staticImgUrl = "https://image.tmdb.org/t/p/original";
  const hoolywoodImg = "/image.png";

  async function getAllActors() {
    const res = await fetch(
      `https://api.themoviedb.org/3/trending/person/week?api_key=d03f158339beceac9f5d36bc0cd52a53`,
      { cache: "force-cache" }
    );
    const data = await res.json();
    return data.results;
  }

  const people = await getAllActors();

  return (
    <div className="container my-5">
      <h2 className="text-white my-5 display-1 fw-bold text-center">Actors</h2>

      <div className="row mt-5">
        <div className="col-md-3">
          <div className="w-25 my-2 border"></div>
          <h3 className=" text-light ">Trending</h3>
          <h3 className=" text-light ">People</h3>
          <h3 className=" text-light ">to watch now</h3>
          <p className="text-light">most watched people by week</p>
          <div className="w-100 mb-3 border"></div>
        </div>

        {people.map(person => (
          <div key={person.id} className="my-movie text-white text-center p-3 col-md-3">
            <Link href={`/Moviedetails/person/${person.id}`} className="text-decoration-none">
                <img src={person.profile_path ? staticImgUrl + person.profile_path : hoolywoodImg} className="mb-2 w-100" style={{height:400}} alt={person.name}/>
                <h5 className=" text-light ">{person.name}</h5>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
