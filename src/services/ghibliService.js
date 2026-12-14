const API_URL = "https://ghibliapi.vercel.app";

export async function getFilms() {
    const response = await fetch(`${API_URL}/films`);

    if (!response.ok) {
        throw new Error("Impossible de récupérer les films.");
    }

    return await response.json();
}

export async function getFilmById(id) {
    const response = await fetch(`${API_URL}/films/${id}`);

    if (!response.ok) {
        throw new Error("Impossible de récupérer ce film.");
    }

    return await response.json();
}
