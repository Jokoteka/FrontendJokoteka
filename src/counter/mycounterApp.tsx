import React, { useState } from 'react'
import useCounter from './hooks/useCounter'

const MyCounterApp = () => {
    const {counter, handleClick, handleReset} = useCounter(20);
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignContent: 'center' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
                <button
                onClick={() => handleClick(1)}
                >+1</button>
                {counter}
                <button
                 onClick={() => handleClick(-1)}
                >-1</button>

                                <button
                 onClick={handleReset}
                >reset</button>
            </div>

        </div>
    )
}

export default MyCounterApp
