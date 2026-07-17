const apikey = import.meta.env.VITE_MOVIE_API_KEY;

const ShowList = ({loading, error, data, searchValue}) => {
//   if(loading){
//     return <p>Loading...</p>
//   }
//   if(error){
//     return <p>{error}</p>
//   }
//   if(data.Response === "False" || data.length === 0){
//     return <p>No Movie Found</p>
//   }

    const handleMovieClick = async (id) => {
        try{
            const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${apikey}`)
            // https://www.omdbapi.com/?i=tt3896198&apikey=fdabc178
            if(!response.ok) {
                throw new Error(`server error with status: ${response.status}`)
            }
            const movieDetails = await response.json();
            console.log(movieDetails)
        }
        catch(error){
            console.log(error.message);
        }
    }

  return (
    <>
    <p>Searched For: {searchValue}</p>
    
    {loading && <p>Loading...</p>}
    {error && <p>{error}</p>}
    {(data.Response==="False" || data.length === 0) && (
        <p>No Movie Found</p>
    )}
    
    {(!loading && !error && data.Response==="True") && (
        <div className='grid grid-cols-4 gap-3'>    
        {data.Search.map(i=>{
            return(
            <div key={i.imdbID} 
                className='w-full border border-cyan-200 hover:border-cyan-600 cursor-pointer'
            >
                <button 
                    onClick={()=>handleMovieClick(i.imdbID)}
                    className="w-full cursor-pointer"
                >
                    <img src={i.Poster} 
                        onError={(e)=>{
                        e.target.src="/img-placeholder.png"
                        }} 
                        className='w-full h-80 object-cover'
                        alt="" 
                        srcset="" 
                    />
                    <div className='p-2'>
                        <h3 className='line-clamp-2'>{i.Title}</h3>
                        <p>{i.year}</p>
                    </div>
                </button>
            </div>
            )
        })}
        </div>
    )}
    </>

  )
}

export default ShowList;