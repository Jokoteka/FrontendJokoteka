import React, { useEffect, useState } from 'react'
import type { Game } from '../interfaces/Game';

const GamesView = () => {
    const [games, setGames] = useState<Game[]>([]);

    useEffect(() => {
      try{
 fetch("http://localhost:8000/api/games")
    .then(res => res.json())
    .then(data => setGames(data));
      } catch{
        
      }
       
    },[]);
  return (
    <div>
      {games.map((game) => (
        <div key = {game.id}>
            {game.name}
        </div>
      ))}
    </div>
  )
}

export default GamesView
