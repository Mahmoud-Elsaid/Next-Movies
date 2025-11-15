import Link from "next/link"

export default function Section({ title, items, staticImgUrl, mediaType }) {
  return (
    <div className="row mt-5">

      <div className="col-md-3">
        <div className='w-25 my-2 border '></div>
            <h3 className=" text-light">{title}</h3>
            <h3 className=" text-light">{mediaType}</h3>
            <h3 className=" text-light">to watch now</h3>
            <p className=' text-light'>most watched by day</p>
        <div className='w-100 mb-3 border'></div>
      </div>

      {items?.map(item => (
        <div className="col-md-3" key={item.id}>
          <Link href={`${mediaType}/${item.id}`} className=" text-decoration-none">
            <div className="text-white text-center p-3">
              <img src={staticImgUrl + item.backdrop_path} className="mb-2 w-100" alt="" />
              <h5 className="fw-bold">{item.title || item.name}</h5>
            </div>
          </Link>
        </div>
      ))}

    </div>
  )
}
