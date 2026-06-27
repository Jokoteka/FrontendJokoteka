import React from 'react'
interface Props {
    title: string;
    previousSearches: string[];
    onLabelClick: (term: string) => void
}
const PreviousSearches = ({ title, previousSearches, onLabelClick }: Props) => {

    return (
        <>
            <div className='previous-searches'>
                <h2>{title}</h2>
                <ul className='previous-searches-list'>
                    {previousSearches.map((search) => (
                        <li
                            onClick={
                                () => {
                                    onLabelClick(search)

                                }
                            }
                        >{search}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default PreviousSearches
