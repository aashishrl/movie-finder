import { createContext } from "react"

export const MovieContext = createContext();

export const movie = {
    name: "Intersteller",
    director: "Christopher Nolan",
    actor: "Mathew Macchonahey"
}

export const anotherMovie = {
    name: "The Dark Knight",
    director: "Christopher Nolan",
    actor: "Heath Ledger"
}

export function MovieProvider({children}) {
    return(
        <MovieContext value={{movie, anotherMovie}}>
            {children}
        </MovieContext>
    )
}