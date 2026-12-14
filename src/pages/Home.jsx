import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Find Your Next Favourite Thing</h1>
          <p>Quality products at great prices, delivered to your door.</p>
          <a href="#products" className="btn">Shop Now</a>
        </div>
      </section>

      <section className="container section" id="products">
        <h2 className="section-title">Featured Products</h2>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}