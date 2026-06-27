import axios from "axios"
import type { GifyResponse } from "../interface/gify.response";
import type { Gif } from "../interface/gif.interface";
import { gifyApi } from "./api/gify.api";


export const getGifsByQuery = async(query: string): Promise<Gif[]> =>{

    const response = await gifyApi<GifyResponse>('/search', {
        params: {
            q: query,
            limit: 10,
        }
    });
    return response.data.data.map((gif) =>({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number( gif.images.original.width),
        height: Number(gif.images.original.height)
    }))
}
//https://api.giphy.com/v1/gifs/search?api_key=FDCgND5TzyvmVNekRoMMuAirz0aaApwi&q=naruto&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips