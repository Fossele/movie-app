function MovieCard({ movie }) {
    function overlay() {
         alert("Overlay on image.")
    }

    return (
        <div className="movie-card">
            <div className="movie-poster"></div>
            <img src={movie.url} alt={movie.title} />
            <div className="movie-overlay">
                <button className="favorite-btn" onClick={overlay}>⏳</button>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    )
}

export default MovieCard;