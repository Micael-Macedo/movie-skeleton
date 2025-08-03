import { IMovie } from "@/interfaces/movie-interface";
import movielist from "@/mock/movielist.json"

export async function getMovies(query?: string, page= 1, limit= 10): Promise<IMovie[]> {
    try {
        await sleep(3000);
        return movielist as IMovie[]
    } catch (error) {
        return [];
    }
}

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
