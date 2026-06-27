import { useState } from "react";
import './itemCounter.css';
interface Props{
    name: string;
    quantity: number;
}

export const ItemCounter = ({name, quantity}: Props) =>{
    const [count, setCount] = useState(quantity);
    const handlePlusClick = () => {
        setCount(count + 1);
    }

    const handleMinusClick = () => {
        setCount(count - 1);
    }
    return(
        <section
        className = "item-row"
        style={{ display: 'flex',
            alignItems:"center",
            gap:10,
         }}>
            <span>
                {name}
            </span>
            <button
            onMouseEnter={()=>{console.log("Entro ")}}
            onClick={handlePlusClick} 
            >+1</button>
            <span>{count}</span>
            <button
            onClick={handleMinusClick}
            >-1</button>
        </section>
        
    )
}