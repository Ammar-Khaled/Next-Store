import ProductForm from '@/components/ProductForm';
import Link from 'next/link';

export default function NewProduct() {
  return (
    <div className="container mt-5 mb-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link href="/products" className="text-decoration-none">Products</Link></li>
          <li className="breadcrumb-item active" aria-current="page">Create Product</li>
        </ol>
      </nav>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <ProductForm />
        </div>
      </div>
    </div>
  );
}
