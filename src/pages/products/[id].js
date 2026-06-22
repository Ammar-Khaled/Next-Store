import Link from 'next/link';
import { useSession } from 'next-auth/react';

import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

export async function getServerSideProps(context) {
  const { id } = context.params;

  await connectDB();
  try {
    const productDoc = await Product.findById(id).lean();
    if (!productDoc) {
      return { notFound: true };
    }
    
    productDoc._id = productDoc._id.toString();
    if (productDoc.createdAt) productDoc.createdAt = productDoc.createdAt.toISOString();
    if (productDoc.updatedAt) productDoc.updatedAt = productDoc.updatedAt.toISOString();
    productDoc.id = productDoc._id; // Map _id to id for consistency
    
    return {
      props: {
        product: productDoc,
      },
    };
  } catch (error) {
    return { notFound: true };
  }
}

export default function ProductDetail({ product }) {
  const { data: session } = useSession();

  return (
    <div className="container mt-5 mb-5">
      <div className="mb-3">
        <Link href="/products" className="text-decoration-none text-secondary d-inline-flex align-items-center">
          <span className="me-2">&larr;</span> Back to Products
        </Link>
      </div>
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

              <div className="mt-4 d-flex gap-3 flex-wrap">
                <button className="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-pill shadow-sm flex-grow-1">Add to Cart</button>
                {session && (
                  <>
                    <Link href={`/products/${product._id}/edit`} className="btn btn-outline-secondary btn-lg px-4 py-3 fw-bold rounded-pill shadow-sm">
                      Edit
                    </Link>
                    <button 
                      onClick={async () => {
                        if (confirm('Are you sure you want to delete this product?')) {
                          await fetch(`/api/products/${product._id}`, { method: 'DELETE' });
                          window.location.href = '/products';
                        }
                      }}
                      className="btn btn-outline-danger btn-lg px-4 py-3 fw-bold rounded-pill shadow-sm">
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}