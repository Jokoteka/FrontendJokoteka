import React, { useEffect, useState } from 'react'

export const colors = {
  red: 'bg-red-500 animate-pulse',
  yelow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',

}

//type TrafficLightColors = 'red'|'yelow'|'green';
type TrafficLightColors = keyof typeof colors;
const useTrafficLight = () => {

    const [ligth, setLight] = useState<TrafficLightColors>('yelow')
  const [countDown, setCountDown] = useState<number>(10)

  const handleColorChange = (color: TrafficLightColors) =>{
      setLight((prev) => {
        return color
      })
  }

  useEffect(() => {
    if(countDown <= 0) return;

    console.log({countDown})
    const intervalId =setInterval(() => {
        setCountDown(prev => prev -1);
    }, 1000)

    return () => {
        clearInterval(intervalId)
    }
  }, [countDown]);


  useEffect(() =>{
    if(countDown > 0){
        return;
    }
    if(ligth == "red"){
        setLight("yelow");
    }
    if(ligth == "yelow"){
        setLight("green");
    }
    if(ligth == "green"){
        setLight("red");
    }

    setCountDown(2);
        

  },[ligth, countDown]);

  return (
    {
        ligth,
        countDown,

        handleColorChange
    }
  )
}

export default useTrafficLight
