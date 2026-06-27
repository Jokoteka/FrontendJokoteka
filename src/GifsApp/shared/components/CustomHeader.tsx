import React from 'react'
import '../../../index.css'

interface Props {
    title: string;
    description: string;
}
const CustomHeader = ({ title, description }: Props) => {
    return (
        <div>
            <div className='content-center' >
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default CustomHeader
