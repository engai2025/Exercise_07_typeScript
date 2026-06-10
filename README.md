 
## TypeScript Exercise 7
 
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/Exercise_07_typeScript)
  
  ***
  ## Code
  ## Welcome.tsx 
  ***
  ```typeScript
 
  
 interface WelcomeProps {
    username: string;
    isPremium: boolean;
}

function Welcome({ username, isPremium }: WelcomeProps) {
    return (
        <div>
            {isPremium ? (
                <h1>Welcome back, premium user, {username}!</h1>
            ) : (
                <h1>Welcome, guest</h1>
            )}
        </div>
    );
}

export default Welcome

 


  ```
  ***
 
## ProductCard.tsx 
  ***
  ```typeScript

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

```
***

  ## ProductCardWithType.tsx 
  ***
  ```typeScript
  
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
```
***

  ## App.tsx 
  ***
  ```typeScript
    import './App.css';
import Welcome from './Welcome';
import ProductCard from './ProductCard';

export default function App() {
  return (
    <>
      <Welcome username="Eng Omar Tood" isPremium={true} />
      <Welcome username="GuestUser" isPremium={false} />

      <ProductCard name="Wireless Mouse" price={25.99} description="Silent clicks." />
      <ProductCard name="Dugsiiye mentorship" price={79.99} />
    </>
  );
}
  ```
  ***
## Output 1
  
  ***
 
  ![Output The Code](../src/result.png)
 
 
   
 
  ***




 
 
  
  ***
  
  ## Programming Language Used
  
  ***
  
  | Programming Language | Framework | Database |
  |:--------------------|:----------|:---------|
  |  TypeScript|         0  |       0 |
  
  ***
  
  ## Task
  
  - [x] Done
  
  





 


