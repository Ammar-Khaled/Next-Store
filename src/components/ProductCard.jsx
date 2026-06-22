import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="card h-100 shadow-sm">
      <img 
        src={product.thumbnail} 
        className="card-img-top p-3" 
        alt={product.title} 
        style={{ height: '200px', objectFit: 'contain' }}
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="badge bg-secondary">
            {product.category.replace('-', ' ')}
          </span>
          <span className="badge bg-warning text-dark">
            ⭐ {product.rating}
          </span>
        </div>
        <h5 className="card-title text-truncate" title={product.title}>
          {product.title}
        </h5>
        <p className="card-text fw-bold text-primary mb-3">
          ${product.price}
        </p>
        <div className="mt-auto">
          <Link href={`/products/${product.id}`} className="btn btn-outline-primary w-100">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
