import { useState } from 'react';
import ShowList from './components/ShowList';

const movieApikey = import.meta.env.VITE_MOVIE_API_KEY;

const App = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!searchValue.trim()) return;
    setSearchValue("");
    setLoading(true);
    setError(null);
    try {
      // const response = await fetch(`https://www.omdbapi.com/?s=${searchValue}&apikey=fdabc178`);
      const response = await fetch(`https://www.omdbapi.com/?s=${searchValue}&apikey=${movieApikey}`);
      console.log(response)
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
    // const searchData = async() => {
    // }

    // searchData();
  }
  
  return (
    <section className="min-h-screen p-10 bg-amber-200">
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
        />
      </div>
    </section>
  )
}

export default App;