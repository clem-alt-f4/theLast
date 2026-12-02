import { Link, useParams } from "react-router-dom";
import films from "../title.json";

const Movie = () => {
  const { id } = useParams();
  const data = films.find((film) => film.id === id);

  if (!data) {
    return (
      <div className="tout">
        <Link className="home" to="/">
          Retour à l’accueil
        </Link>
        <p>Film introuvable.</p>
      </div>
    );
  }

  return (
    <div>
      <img src={data.movie_banner} alt="" className="ban" />
      <Link className="home" to="/">
        <div className="home">
          <div className="fond"></div>
        </div>
      </Link>
      <div className="tout">
        <div className="joe">
          <img src={data.image} alt={data.title} />
          <div className="info">
            <div className="int">
              <h1>{data.title}</h1>
              <h1>{data.original_title_romanised}</h1>
              <h1>{data.original_title}</h1>
              <div className="infofo">
                <h2>Sortie en {data.release_date}</h2>
                <h2>Durée {data.running_time} min</h2>
                <h3>Réalisé par {data.director}</h3>
                <h3>Produit par {data.producer}</h3>
                <h4>Note : {data.rt_score}/100</h4>
              </div>
              <p>{data.description}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="movie">
        {data.movie ? (
          <iframe
            src={data.movie}
            width="640"
            height="360"
            title={data.title}
            frameBorder="0"
            allowFullScreen
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            className="filmvf"
          />
        ) : (
          <p>Vidéo indisponible.</p>
        )}
      </div>
    </div>
  );
};

export default Movie;
