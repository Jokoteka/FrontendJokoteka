import React, { useState } from 'react'

export interface Props{
    initialValue: number;
}
const useCounter = (initialValue: number) => {
    const [counter, setCounter] = useState(initialValue)
    const increment = () =>{
        setCounter((prev) =>{return prev + 1})
    }
    const decrement = () =>{
        if(counter <= 0){
            return;
        }
        setCounter((prev) =>{return prev - 1})
    }
  return ({

    counter,
    increment,
    decrement
  });
}

export default useCounter
