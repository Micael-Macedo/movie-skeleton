import Link from "next/link";
import { getMovies } from "../services/movie.service";
import { Movies } from "./movies";
import { Suspense } from "react";
import Skeleton from "./skeleton";

export default async function Page() {
    return (
    <section className='py-24 flex justify-center'>
      <div className='container'>
        <div className='mb-12 flex items-center justify-between gap-x-16'>
          <h1 className='text-3xl font-bold'>Movies</h1>

          <div className='grow'>
            {/* <Search search={search} /> */}
          </div>

          <div className='flex space-x-6'>
            {/* <Link
              href={{
                pathname: '/movies',
                query: {
                  ...(search ? { search } : {}),
                  page: page > 1 ? page - 1 : 1
                }
              }}
              className={clsx(
                'rounded border bg-gray-100 px-3 py-1 text-sm text-gray-800',
                page <= 1 && 'pointer-events-none opacity-50'
              )}
            >
              Previous
            </Link>
            <Link
              href={{
                pathname: '/movies',
                query: {
                  ...(search ? { search } : {}),
                  page: page + 1
                }
              }}
              className='rounded border bg-gray-100 px-3 py-1 text-sm text-gray-800'
            >
              Next
            </Link> */}
          </div>
        </div>

        <Suspense fallback={<Skeleton />}>
            <Movies />
        </Suspense>
      </div>
    </section>
    )
}