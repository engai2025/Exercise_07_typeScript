 
type ProductCardTypeProps = {
    name: string;
    price: number;
    description?: string;
};

function ProductCardWithType({ name, price, description }: ProductCardTypeProps) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Price: ${price}</p>
            {description && <p>{description}</p>}
        </div>
    );
}

export default ProductCardWithType