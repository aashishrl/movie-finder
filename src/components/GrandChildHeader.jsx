import {useContext} from 'react';
import { MovieContext } from '../movieContext';

export default function GrandChildHeader () {
    const {movie, anotherMovie} = useContext(MovieContext);

    return (
        <div>
            <header className="w-fit mb-6 p-4 bg-cyan-400">
                <h1>Fav Movie: {movie.name}</h1>
                <p>Directed By: {movie.director}</p>
                <p>Actor: {movie.actor}</p>
            </header>
            <header className="w-fit mb-6 p-4 bg-cyan-400">
                <h1>Fav Movie: {anotherMovie.name}</h1>
                <p>Directed By: {anotherMovie.director}</p>
                <p>Actor: {anotherMovie.actor}</p>
            </header>
        </div>
    )
}