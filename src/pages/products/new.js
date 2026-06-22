import ProductForm from '@/components/ProductForm';
import Link from 'next/link';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]";

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return {
      redirect: {
        destination: '/api/auth/signin',
        permanent: false,
      },
    };
  }

  return {
    props: {
      session,
    },
  };
}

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
