import React, { useEffect, useState } from "react";
import Search1 from "./components/Search1";
import Spinner from "./components/Spinner";
import MovieCart from "./components/MovieCart";

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}
const App = () => {


  const [searchTerm, setSearchTerm] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const [movieList, setMovieList] = useState([]);

  const [IsLoading, setIsLoading] = useState(false);



  const fetchMovies = async () => {

    setIsLoading(true);
    setErrorMessage('');
    try {
      const endPoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endPoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      if (data.Response === 'False') {
        setErrorMessage(data.Error || 'Failed to fetch Movies ');
        setMovieList([]);
        return;
      }  //agr does not work we return empty array and return but if exceed then see next line we will simplyy show

      setMovieList(data.results || []);

    } catch (error) {
      console.error(`Error Fetching movies: ${error}`);
      setErrorMessage('Error fetching Movies. Please try again later. ');
    }

    finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="hero banner" />
          <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle</h1>
          <Search1 searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        <section className="all-movies">
          <h2 className="mt-[40px]">All Movies</h2>
          {IsLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCart key={movie.id} movie={movie}/>
              ))}
            </ul>
          )}
        </section>
      </div>

    </main>
  )
}

export default App;