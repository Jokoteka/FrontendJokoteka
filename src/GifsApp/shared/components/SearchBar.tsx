import React, { useEffect, useState } from 'react'

interface Porps {
    placeholder: string;
    buttonText: string;
    handleSearch: (term: string) => void
}
const SearchBar = ({ placeholder, buttonText, handleSearch }: Porps) => {
    const [inputText, setInputText] = useState('');

    useEffect(() =>{

        const timeoutId = setTimeout(() => {
            onQuery(inputText);
        }, 700);
        
        return () => {
            clearTimeout(timeoutId);
        }
    },[inputText])
    const onQuery = (term: string) => {
        if(inputText === ""){
            return;
        }

        handleSearch(term);
    }
    return (
        <>
            <div className='search-container'>
                <input
                    value={inputText}
                    onChange={(event) => (setInputText(event.target.value))}
                    type='text' placeholder={placeholder}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            handleSearch(inputText);
                        }
                    }}
                />
                <button
                    onClick={() => (onQuery(inputText))}
                >{buttonText}</button>
            </div>
        </>
    )
}

export default SearchBar
