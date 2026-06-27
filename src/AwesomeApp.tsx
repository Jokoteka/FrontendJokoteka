import type { CSSProperties } from "react";

 const name = "Eduasdad";
    const lastName = "Montasdsasdfdero"
    const games = ["zelda","dk","kaka","culo"]
    const isActive = true;
    const address = {
        zipcode: 3,
        country: 4,
    }
const myStyles: CSSProperties = {
    backgroundColor: 'red',
      borderRadius: isActive? 10: 0,
       padding: 10,
       marginTop: 200,
    };

export const AwesomeApp = () =>{
   
    return(
        <>
        <h1>{name}</h1>
        <h2>{lastName}</h2>
         <h2>{games.join(', ')}</h2>
        <h1>{isActive?'true':"false" }</h1>
        <h1
        style={myStyles}
        >{JSON.stringify(address)}</h1>
        </>
    );
}