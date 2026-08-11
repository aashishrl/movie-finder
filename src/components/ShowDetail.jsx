const ShowDetail = ({movieDetail}) => {
    if(!movieDetail) return null;
    
    return(
        <section className="fixed inset-0 bg-black/50 z-100 overflow-hidden">
            <div className="absolute top-0 right-0 h-full w-100 p-4 text-white bg-black">
                <img 
                src={movieDetail.Poster}

                onError={e=>e.target.src="/img-placeholder.png"}
                alt="" srcset="" 
                className="w-full h-65 object-cover"
                />
                <h3>{movieDetail.Title}</h3>
                <p>{movieDetail.Year}</p>
            </div>
        </section>
    )
}

export default ShowDetail;