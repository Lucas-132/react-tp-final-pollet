import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    return (
        <article className="movie-card">
            <img src={movie.image} alt={movie.title} />

            <div>
                <h2>{movie.title}</h2>
                <p>Réalisateur : {movie.director}</p>
                <p>Année : {movie.release_date}</p>
                <p>{movie.description}</p>

                <Link to={`/movies/${movie.id}`}>Voir le détail</Link>
            </div>
        </article>
    );
}

export default MovieCard;