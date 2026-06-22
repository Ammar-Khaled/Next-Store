import { useActionState } from 'react';
import { useRouter } from 'next/router';

export default function ProductForm({ initialData = null }) {
  const router = useRouter();

  const submitAction = async (previousState, formData) => {
    const isUpdating = !!initialData?._id;
    const url = isUpdating 
      ? `/api/products/${initialData._id}` 
      : '/api/products';
    const method = isUpdating ? 'PUT' : 'POST';

    const data = {
      title: formData.get('title'),
      description: formData.get('description'),
      price: parseFloat(formData.get('price')),
      category: formData.get('category'),
      thumbnail: formData.get('thumbnail'),
      rating: parseFloat(formData.get('rating') || 0),
      brand: formData.get('brand'),
      stock: parseInt(formData.get('stock') || 0, 10),
    };

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        return { error: errorData.error };
      }

      router.push('/products');
      return { error: null };
    } catch (err) {
      return { error: err.message };
    }
  };

  const [state, action, isPending] = useActionState(submitAction, { error: null });

  return (
    <form action={action} className="card p-4 shadow-sm border-0 rounded-4">
      <h3 className="mb-4">{initialData ? 'Edit Product' : 'Create Product'}</h3>
      {state.error && <div className="alert alert-danger">{state.error}</div>}

      <div className="mb-3">
        <label className="form-label fw-bold">Title</label>
        <input
          type="text"
          className="form-control"
          name="title"
          defaultValue={initialData?.title || ''}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Description</label>
        <textarea
          className="form-control"
          name="description"
          rows="3"
          defaultValue={initialData?.description || ''}
          required
        ></textarea>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label fw-bold">Price ($)</label>
          <input
            type="number"
            className="form-control"
            name="price"
            min="0"
            step="0.01"
            defaultValue={initialData?.price || 0}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label fw-bold">Category</label>
          <input
            type="text"
            className="form-control"
            name="category"
            defaultValue={initialData?.category || ''}
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-bold">Thumbnail URL</label>
        <input
          type="url"
          className="form-control"
          name="thumbnail"
          defaultValue={initialData?.thumbnail || ''}
        />
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <label className="form-label fw-bold">Rating</label>
          <input
            type="number"
            className="form-control"
            name="rating"
            min="0"
            max="5"
            step="any"
            defaultValue={initialData?.rating || 0}
          />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label fw-bold">Brand</label>
          <input
            type="text"
            className="form-control"
            name="brand"
            defaultValue={initialData?.brand || ''}
          />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label fw-bold">Stock</label>
          <input
            type="number"
            className="form-control"
            name="stock"
            min="0"
            defaultValue={initialData?.stock || 0}
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-lg mt-3 w-100" disabled={isPending}>
        {isPending ? 'Saving...' : (initialData ? 'Update Product' : 'Create Product')}
      </button>
    </form>
  );
}
