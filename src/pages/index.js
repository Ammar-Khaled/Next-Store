import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="p-5 text-center bg-light rounded-3 shadow-sm border">
        <h1 className="display-4 fw-bold text-dark">Welcome to Our Store</h1>
        <p className="lead mt-3 text-muted">
          Discover our amazing collection of products at unbeatable prices.
        </p>
        <hr className="my-4 mx-auto w-50" />
        <Link href="/products" className="btn btn-primary btn-lg mt-3 px-5 py-2 fw-semibold rounded-pill">
          View Products
        </Link>
      </div>
    </div>
  );
}
