import { IMovie } from "@/interfaces/movie-interface";
import Image from "next/image";

export function Movies({movies}: {movies: IMovie[] | undefined}) {
    return (
        <ul
            role="list"
            className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid"
        >
            {movies?.map(movie => (
                <li key={movie.id} className="relative">
                    <div className="group block aspect-square w-full">
                        <Image
                        src={movie.poster} 
                        alt=""
                        className="object-cover group-hover:opacity-5"
                        width={300}
                        height={300}
                        />
                    </div>
                    <p className="mt-2 block truncate font-medium">{movie.title}</p>
                    <p className="mt-2 block truncate font-medium">{movie.cast.join(", ")}</p>
                    <p className="block text-sm text-gray-400">{movie.year}</p>
                </li>
            ))}

        </ul>
    )
}