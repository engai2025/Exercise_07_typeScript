interface ProductProps {
    name: string;
    price: number;
    description?: string;  
}

function ProductCard({ name, price, description }: ProductProps) {
    return (
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h2>{name}</h2>
            <p>Price: ${price}</p>
            {description && <p>Description: {description}</p>}
        </div>
    );
}

export default ProductCard