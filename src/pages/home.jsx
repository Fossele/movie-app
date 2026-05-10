import { flushSync } from "react-dom";
import MovieCard from "../components/movie-card.jsx";
import { useState, useEffect, use } from "react";
import { getPopularMovies, searchMovies } from "../services/api.js";



function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (err) {
                console.log(err);
                setError("Failed to load movies...");
            } finally {
                setLoading(false);
            }
        }

    }, []);

 async function handleSubmit(e) {
        e.preventDefault();
        if(!searchQuery.trim()) return
        if (loading) return

        setLoading(true);
        try {
            const searchResults = await searchMovies(searchQuery);
            searchMovies(searchResults);
            setError(null);
        } catch (err) {
            console.log(err);
            setError("Failed to search movies...");
        }finally{
            setLoading(false);
        }
        setSearchQuery('');
    }

    function handleInput(e) {
        setSearchQuery(e);
    }


    return (
        <>
            <div className="home">
                <form onSubmit={handleSubmit} className="search-form">
                    <input type="text" placeholder="Search for input" className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    <button type="submit" className="search-button">Search</button>
                </form>
                {error && <div className="error-message">{error}</div>}

                {loading ? (<div className="loading">Loading...</div>
                ) : (<div className="movie-grid">
                    {movies.map(movie => (<MovieCard movie={movie} key={movie.id} />))}
                </div>)}

            </div>
        </>

    )
}

export default Home;