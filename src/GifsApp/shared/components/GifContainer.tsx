import React from 'react'

import '../../../index.css'
import type { Gif } from '../../interface/gif.interface'
interface Props {
    mockGifs: Gif[]
}
const GifContainer = ({ mockGifs }: Props) => {
    return (
        <>
            <div className='gifs-container'>
                {mockGifs.map((gif) => (<div key={gif.id} className='gif-card'>
                    <img src={gif.url} alt={gif.title} />
                    <h3>{gif.title}</h3>
                    <p>
                        {gif.width} x {gif.height} ({1.5}mb)
                    </p>

                </div>))}
            </div>
        </>
    )
}

export default GifContainer
