import { getMovies } from "../services/movie.service";
import { Movies } from "./movies";

export default async function Page() {
    const movies = await getMovies()


    return (
        <section>
            <Movies movies={movies} />
        </section>
    )
}