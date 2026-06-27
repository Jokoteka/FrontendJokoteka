import React, { useState } from 'react'
import '../index.css'
import { mockGifs } from './mock-data/gifs.mock'
import CustomHeader from './shared/components/CustomHeader'
import SearchBar from './shared/components/SearchBar'
import PreviousSearches from './shared/components/PreviousSearches'
import GifContainer from './shared/components/GifContainer'
import { getGifsByQuery } from './Actions/get-gifs-by-query.action'
import type { Gif } from './interface/gif.interface'
import useGif from './shared/hooks/useGif'

const GifsApp = () => {

    const {previousSearches,gifData, handleLabelClick, handleSearch} = useGif();
    return (
        <>
            <CustomHeader
                title='Buscador de Gifs'
                description='Descubre y comparte el gif perfecto'
            />
            <SearchBar placeholder='Buscar' buttonText='Buscar gifs' handleSearch={handleSearch} />
            <PreviousSearches title="Busquedas previas" previousSearches={previousSearches} onLabelClick={handleLabelClick} />
            <GifContainer mockGifs={gifData} />

        </>

    )
}

export default GifsApp
