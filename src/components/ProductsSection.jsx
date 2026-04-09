import product1 from "../assets/product-1.jpg"
import product2 from "../assets/product-2.jpg";
import product3 from "../assets/product-3.jpg";
import product4 from "../assets/product-4.jpg";
import product5 from "../assets/product-5.jpg";
import product6 from "../assets/product-6.jpg";

const products = [
  { name: "Protein chocolate", price: "$99.02", rating: 4, image: product1 },
  { name: "Mint flavour chocolate", price: "$99.02", rating: 4, image: product2 },
  { name: "Milk flavour chocolate", price: "$99.02", rating: 4, image: product3 },
  { name: "Protein chocolate", price: "$99.02", rating: 4, image: product4 },
  { name: "Mint flavour chocolate", price: "$99.02", rating: 4, image: product5 },
  { name: "cafe flavour chocolate", price: "$99.02", rating: 4, image: product6 },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <svg
        key={star}
        className={`w-3 h-3 ${star <= rating ? "text-primary" : "text-muted-foreground"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const ProductsSection = () => {
  return (
    <section id="products" className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-10">
          <h2 className="font-oswald font-bold text-2xl lg:text-3xl text-foreground mb-1">
            Our Products
          </h2>
          <p className="text-primary text-sm">
            Fuel Your Workouts with Protein-Packed Nutrition
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-card-foreground text-sm mb-1">
                  {product.name}
                </h3>
                <StarRating rating={product.rating} />
                <p className="text-primary font-semibold text-sm mt-1.5">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;