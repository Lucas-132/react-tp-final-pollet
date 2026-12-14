import { useState, useEffect } from "react";
import { getFilms } from "../../services/ghibliService";
import MovieCard from "../../components/MovieCard";

function MoviesList() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [sortOrder, setSortOrder] = useState("asc");
    const [currentPage, setCurrentPage] = useState(1);

    const [search, setSearch] = useState("");

    const moviesPerPage = 6;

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
    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
    );

    const sortedMovies = [...filteredMovies].sort((a, b) => {
        return sortOrder === "asc"
            ? Number(a.release_date) - Number(b.release_date)
            : Number(b.release_date) - Number(a.release_date);
    });

    const indexOfLastMovie = currentPage * moviesPerPage;
    const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;

    const currentMovies = sortedMovies.slice(indexOfFirstMovie, indexOfLastMovie);

    const totalPages = Math.ceil(sortedMovies.length / moviesPerPage);

    return (
        <main>
            <h1>Les films du Studio Ghibli</h1>

            <p>{movies.length} films disponibles</p>

            <label htmlFor="search">Rechercher un film :</label>
            <input
                id="search"
                type="text"
                placeholder="Ex. : Totoro"
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                }}
            />

            <label htmlFor="sort">Trier par année :</label>

            <select
                id="sort"
                value={sortOrder}
                onChange={(e) => {
                    setSortOrder(e.target.value);
                    setCurrentPage(1);
                }}
            >
                <option value="asc">Du plus ancien au plus récent</option>
                <option value="desc">Du plus récent au plus ancien</option>
            </select>

            {currentMovies.length > 0 ? (
                <div className="movies-list">
                    {currentMovies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            ) : (
                <p>Aucun film trouvé.</p>
            )}

            <div className="pagination">
                <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    Précédent
                </button>

                <span>
                    Page {currentPage} / {totalPages}
                </span>

                <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Suivant
                </button>
            </div>
        </main>
    );
}

export default MoviesList;
