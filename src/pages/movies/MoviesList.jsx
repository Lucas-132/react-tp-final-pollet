import { useState, useEffect } from "react";
import { getFilms } from "../../services/ghibliService";
import MovieCard from "../../components/MovieCard";

function MoviesList() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchMovies() {
            try {
                const data = await getFilms();
                setMovies(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, []);

    if (loading) {
        return <p>Chargement des films...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <main>
            <h1>Les films du Studio Ghibli</h1>

            <div className="movies-list">
                {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </main>
    );
}

export default MoviesList;