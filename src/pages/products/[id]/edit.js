import ProductForm from '@/components/ProductForm';
import Link from 'next/link';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../api/auth/[...nextauth]";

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

    return {
      props: {
        product: productDoc,
        session
      }
    };
  } catch (error) {
    return { notFound: true };
  }
}

export default function EditProduct({ product }) {
  return (
    <div className="container mt-5 mb-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link href="/products" className="text-decoration-none">Products</Link></li>
          <li className="breadcrumb-item"><Link href={`/products/${product._id}`} className="text-decoration-none">{product.title}</Link></li>
          <li className="breadcrumb-item active" aria-current="page">Edit</li>
        </ol>
      </nav>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <ProductForm initialData={product} />
        </div>
      </div>
    </div>
  );
}
