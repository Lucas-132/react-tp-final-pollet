import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getFilmById } from "../../services/ghibliService";

function MovieDetail() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchMovie() {
            try {
                const data = await getFilmById(id);
                setMovie(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchMovie();
    }, [id]);

    if (loading) return <p>Chargement du film...</p>;
    if (error) return <p>{error}</p>;
    if (!movie) return <p>Film introuvable.</p>;

    return (
        <main>
            <Link to="/movies">← Retour aux films</Link>

            <h1>{movie.title}</h1>

            <img
                src={movie.movie_banner || movie.image}
                alt={movie.title}
                className="movie-banner"
            />

            <p><strong>Titre original :</strong> {movie.original_title}</p>
            <p><strong>Réalisateur :</strong> {movie.director}</p>
            <p><strong>Producteur :</strong> {movie.producer}</p>
            <p><strong>Année :</strong> {movie.release_date}</p>
            <p><strong>Durée :</strong> {movie.running_time} minutes</p>
            <p>{movie.description}</p>
        </main>
    );
}

export default MovieDetail;