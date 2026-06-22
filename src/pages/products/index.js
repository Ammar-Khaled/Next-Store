import { useState, useDeferredValue, useTransition } from 'react';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import SortDropdown from '@/components/SortDropdown';

import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]";

export async function getServerSideProps(context) {
  await connectDB();
  
  const session = await getServerSession(context.req, context.res, authOptions);
  
  let localProducts;
  if (session) {
    localProducts = await Product.find({}).sort({ createdAt: -1 }).lean();
  } else {
    // Unauthenticated: only fetch one row (4 products)
    localProducts = await Product.find({}).sort({ createdAt: -1 }).limit(4).lean();
  }
  
  const formattedLocal = localProducts.map(p => {
    p._id = p._id.toString();
    if (p.createdAt) p.createdAt = p.createdAt.toISOString();
    if (p.updatedAt) p.updatedAt = p.updatedAt.toISOString();
    p.id = p._id; // Map so ProductCard works
    return p;
  });

  return {
    props: {
      products: formattedLocal,
      session,
    }
  };
}

export default function Products({ products }) {
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('');

  const [inputCategory, setInputCategory] = useState('All');
  const [categoryQuery, setCategoryQuery] = useState('All');

  const [inputSort, setInputSort] = useState('default');
  const [sortQuery, setSortQuery] = useState('default');

  const [isPending, startTransition] = useTransition();

  const deferredQuery = useDeferredValue(query);
  const deferredCategoryQuery = useDeferredValue(categoryQuery);
  const deferredSortQuery = useDeferredValue(sortQuery);

  const allCategories = products.map((p) => p.category);
  const categories = ["All", ...new Set(allCategories)];

  let filteredProducts = products;

  if (deferredCategoryQuery !== 'All') {
    filteredProducts = filteredProducts.filter((p) => p.category === deferredCategoryQuery);
  }

  if (deferredQuery) {
    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(deferredQuery.toLowerCase())
    );
  }

  if (deferredSortQuery !== 'default') {
    filteredProducts = [...filteredProducts];
    if (deferredSortQuery === 'price-asc') {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (deferredSortQuery === 'price-desc') {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (deferredSortQuery === 'rating') {
      filteredProducts.sort((a, b) => b.rating - a.rating);
    }
  }

  const handleSearch = (e) => {
    setInputValue(e.target.value);
    startTransition(() => {
      setQuery(e.target.value);
    });
  };

  const handleCategoryChange = (e) => {
    setInputCategory(e.target.value);
    startTransition(() => {
      setCategoryQuery(e.target.value);
    });
  };

  const handleSortChange = (e) => {
    setInputSort(e.target.value);
    startTransition(() => {
      setSortQuery(e.target.value);
    });
  };

  const clearFilters = () => {
    setInputValue('');
    setInputCategory('All');
    setInputSort('default');
    startTransition(() => {
      setQuery('');
      setCategoryQuery('All');
      setSortQuery('default');
    });
  };

  const isStale = query !== deferredQuery || categoryQuery !== deferredCategoryQuery || sortQuery !== deferredSortQuery || isPending;

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4 gap-3 flex-wrap">
        <h1 className="mb-0">Products</h1>
        <div className="d-flex gap-2 flex-grow-1 justify-content-end position-relative">
          <SortDropdown
            inputSort={inputSort}
            onSortChange={handleSortChange}
          />
          <FilterBar
            categories={categories}
            inputCategory={inputCategory}
            onCategoryChange={handleCategoryChange}
          />
          <SearchBar
            value={inputValue}
            onChange={handleSearch}
            isStale={isStale}
          />
        </div>
      </div>

      <div className="row g-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h4 className="text-muted">No products found.</h4>
            <button className="btn btn-primary mt-3" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
