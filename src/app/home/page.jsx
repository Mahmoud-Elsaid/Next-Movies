



import React from 'react'
import MoviesPage from '../movie/page'
import Tvshows from '../tv/page'
import ActorsPage from '../actors/page'

export default function HomePage() {
    return (
        <div>
            <MoviesPage/>
            <Tvshows/>
            <ActorsPage/>
            
        </div>
    )
}
