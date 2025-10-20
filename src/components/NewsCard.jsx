import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye, FaStar } from "react-icons/fa";

const NewsCard = ({ news }) => {
  const { title, author, rating, total_view, thumbnail_url, details } = news;

  return (
    <div className="card w-full bg-base-100 shadow-md hover:shadow-xl transition duration-300 ga">
      {/* Author Info */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex justify-between">
            <div className="">
              <h3 className="font-semibold text-sm">{author.name}</h3>
              <p className="text-xs text-gray-500">
                {new Date(author.published_date).toDateString()}
              </p>
            </div>
          </div>
        </div>
        <div>
          <button className="btn btn-ghost btn-sm">
            <i className="fa-solid fa-share-nodes"></i>
          </button>
        </div>
        <div className="flex gap-2">
          <CiBookmark />
          <CiShare2 />
        </div>
      </div>

      {/* News Image */}
      <figure className="px-4 pt-4">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-48 object-cover"
        />
      </figure>

      {/* News Content */}
      <div className="card-body">
        <h2 className="card-title text-base md:text-lg">{title}</h2>
        <p className="text-gray-600 text-sm">
          {details.slice(0, 200)}...
          <span className="link link-primary"> Read More</span>
        </p>

        <div className="flex justify-between items-center pt-2 border-t mt-3">
          {/* Rating */}
          <div className="flex items-center gap-1 text-warning">
            {[...Array(Math.round(rating.number))].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="text-gray-700 ml-1">{rating.number}</span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-1 text-gray-500">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
