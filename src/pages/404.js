import { useRouter } from 'next/router';

export default function Custom404() {
  const router = useRouter();

  return (
    <div className="container mt-5 text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="py-5">
        <h1 className="display-1 fw-bold text-primary mb-3">404</h1>
        <h2 className="mb-4 text-dark">Oops! Page Not Found</h2>
        <button 
          onClick={() => router.replace("/products")} 
          className="btn btn-primary btn-lg px-5 rounded-pill shadow-sm"
        >
          Return to Products
        </button>
      </div>
    </div>
  );
}
