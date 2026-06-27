import React, { useRef, useState } from 'react'
import { getGifsByQuery } from '../../Actions/get-gifs-by-query.action';
import type { Gif } from '../../interface/gif.interface';

const useGif = () => {
    const [previousSearches, setPreviousSearches] = useState(['Goku', 'Goku', 'Goku', 'Goku', 'Goku',])
    const [gifData, setGifData] = useState<Gif[]>([]);
    const gifsCache = useRef<Record<string, Gif[]>>({

    });
    //const gifsCache: Record<string, Gif[]> = {}

    const handleLabelClick = (term: string) => {

        if(gifsCache.current[term]){
            setGifData(gifsCache.current[term]);
            return;
        }
        console.log("xD")
        handleSearch(term);
    }

    const handleSearch = async (query: string = '') => {
console.log("xDS")
        if(query == "") {
            return;
        }

        if(!previousSearches.includes(query)){
           setPreviousSearches([query, ...previousSearches].slice(0, 5));
        }

        

        const gifs = await getGifsByQuery(query);
        setGifData(gifs);
        gifsCache.current[query] = gifs;
    }
  return {
    previousSearches,
    gifData, 

    handleLabelClick,
    handleSearch
  }
}

export default useGif
