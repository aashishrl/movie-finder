import { useState } from 'react';
import ShowList from './components/ShowList';
import ShowDetail from './components/ShowDetail';
// import { anotherMovie, movie, MovieContext } from './movieContext';
import { MovieProvider } from './movieContext';
import Header from './components/Header';

const movieApikey = import.meta.env.VITE_MOVIE_API_KEY;

const App = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");

  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const query = searchValue.trim();
    if(!query) return;
    
    setSearchedQuery(query);
    
    setSearchValue("");
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${movieApikey}`);
      if(!response.ok){
        throw new Error(`server error, status: ${response.status}`)
      }
      const movies = await response.json();
      setData(movies)
    }catch(error){
      setError(error.message)
    }finally{
      setLoading(false);
    }
  }
  
  return (
    <MovieProvider>
      <section className="min-h-screen p-10 bg-amber-200">
        <Header/>
        <div>
          <form onSubmit={handleSubmit} className="flex gap-2 items-center">
            <input 
              type="text" 
              value={searchValue} 
              onChange={(e)=>setSearchValue(e.target.value)}
              className="p-2 border border-black"/>
            <button className="p-2 text-white bg-amber-700 border border-black" type="submit">Search</button>
          </form>
        </div>
        <div className='mt-4 p-4 bg-white'>
          <ShowList
            loading={loading}
            error={error}
            data={data}
            searchValue={searchedQuery}
            onMovieSelect={setSelectedMovie}
          />
        </div>

        <ShowDetail movieDetail={selectedMovie}/>
      </section>
    </MovieProvider>
    // <MovieContext value={{movie, anotherMovie}}>
    // </MovieContext>
  )
}

export default App;