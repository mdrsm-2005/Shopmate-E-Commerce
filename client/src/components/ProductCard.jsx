import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>

        <p className="product-category">
          {product.category}
        </p>

        <div className="product-price">
          ${product.price}
        </div>

        <button className="product-btn">
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;