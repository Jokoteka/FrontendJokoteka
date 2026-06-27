import React, { useState } from 'react'


const useCounter = (initialValue:number = 10) => {
    const [counter, setCounter] = useState(initialValue);

    const handleClick = (value: number) =>{
        setCounter( (PrevState)  => PrevState + value);
    }

       const handleReset = () =>{
        setCounter( 10);
    }
  return {
    //Values
    counter,

    //methods
    handleClick,
    handleReset
  }
}

export default useCounter
