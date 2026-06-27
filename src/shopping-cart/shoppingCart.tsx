import { ItemCounter } from "./itemCounter"

interface ItemInCart{
    productName: string;
    quantity: number;
}

const itemsInCar: ItemInCart[] = [
    {productName: "switch",
        quantity: 3
    },
    {productName: "xbox",
        quantity: 14
    },
    {productName: "culete",
        quantity: 44
    },

]
export const ShoppingCart = () => {
    return (

        <>
            <div>Carrito</div>
            {itemsInCar.map((item) => (
                <ItemCounter key={item.productName} name = {item.productName} quantity={item.quantity}></ItemCounter>

            ))}

        </>
    )

}