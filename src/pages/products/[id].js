import Link from 'next/link';

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking'
  };
}

export async function getStaticProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();
  return {
    props: {
      product,
    },
  };
}

export default function ProductDetail({ product }) {
  return (
    <div className="container mt-5 mb-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link href="/products" className="text-decoration-none">Products</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{product.title}</li>
        </ol>
      </nav>

      <div className="card shadow border-0 rounded-4 overflow-hidden">
        <div className="row g-0">
          <div className="col-md-6 d-flex align-items-center justify-content-center bg-light p-4">
            {product.thumbnail ? (
              <img
                src={product.thumbnail}
                alt={product.title}
                className="img-fluid mix-blend-multiply"
                style={{ maxHeight: '450px', objectFit: 'contain' }}
              />
            ) : (
              <div className="text-muted">No Image Available</div>
            )}
          </div>
          <div className="col-md-6">
            <div className="card-body p-5 d-flex flex-column h-100 justify-content-center">
              <div className="mb-3">
                <span className="badge bg-primary text-uppercase px-3 py-2 me-2 rounded-pill">{product.category}</span>
                <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">⭐ {product.rating}</span>
              </div>
              <h1 className="card-title fw-bolder text-dark mb-3 display-6">{product.title}</h1>
              <h2 className="text-success fw-bold mb-4">${product.price}</h2>
              <p className="card-text lead text-secondary mb-4 lh-base">{product.description}</p>

              {product.brand && (
                <div className="mb-4">
                  <span className="text-muted fw-bold">Brand:</span> <span className="text-dark">{product.brand}</span>
                </div>
              )}

              <div className="mt-4 d-flex gap-3">
                <button className="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-pill w-100 shadow-sm">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}