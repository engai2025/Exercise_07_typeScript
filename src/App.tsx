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