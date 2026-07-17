const ShowList = ({loading, error, data}) => {
  if(loading){
    return <p>Loading...</p>
  }
  if(error){
    return <p>{error}</p>
  }
  if(data.Response === "False" || data.length === 0){
    return <p>No Movie Found</p>
  }
  return (
    <div className='grid grid-cols-4 gap-3'>
      {data.Search.map(i=>{
        return(
          <div key={i.imdbID} className='border border-cyan-400'>
            <button>
                <img src={i.Poster} 
                onError={(e)=>{
                e.target.src="/img-placeholder.png"
                }} 
                className='w-full h-80 object-cover'
                alt="" 
                srcset="" />
                <div className='p-2'>
                <h3 className='line-clamp-2'>{i.Title}</h3>
                <p>{i.year}</p>
                </div>
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default ShowList;