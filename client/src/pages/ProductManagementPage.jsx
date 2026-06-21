import { useEffect, useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Loader from '../components/Loader';
import { Upload, Trash2, Edit3, Plus, Image as ImageIcon, Package, DollarSign, Database as Layers } from 'lucide-react';

const ProductManagementPage = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: '', imageUrl: '', stock: '' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products');
      setProducts(Array.isArray(data) ? data : (data.products || []));
    } catch (err) {
      toast.error('Unable to load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getImageUrl = (url) => {
    if (!url) return 'https://via.placeholder.com/400x400?text=No+Image';
    if (url.startsWith('http')) return url;
    return `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${url}`;
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    setUploadProgress(0);

    try {
      const config = {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        },
      };

      const { data } = await api.post('/upload', formData, config);
      setForm({ ...form, imageUrl: data });
      toast.success('Image uploaded successfully!');
    } catch (err) {
      toast.error('Image upload failed. JPG/PNG/WEBP only.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading(editingId ? 'Updating product...' : 'Creating product...');

    try {
      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, productData);
        toast.success('Product updated successfully!', { id: loadingToast });
      } else {
        await api.post('/products', productData);
        toast.success('Product created successfully!', { id: loadingToast });
      }

      setForm({ name: '', description: '', price: '', category: '', imageUrl: '', stock: '' });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Action failed.', { id: loadingToast });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted successfully.');
      fetchProducts();
    } catch (err) {
      toast.error('Unable to delete product.');
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      stock: product.stock,
    });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Product Inventory</h1>
          <p style={{ color: 'var(--text-muted)' }}>Maintance and update your product catalog efficiently.</p>
        </div>
        <div className="badge badge-shipped" style={{ fontSize: '1rem', padding: '0.5rem 1.25rem' }}>
          {products.length} Products Active
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(350px, 450px) 1fr', alignItems: 'start', gap: '3rem' }}>
        {/* Modernized Form Card */}
        <div className="card" style={{ position: 'sticky', top: '100px', padding: '2rem', border: '1px solid var(--primary-color)' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {editingId ? <Edit3 size={24} /> : <Plus size={24} />}
            {editingId ? 'Edit Performance' : 'New Product'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="label">Product Identity</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Ultra HD Display" required />
            </div>
            
            <div className="form-group">
              <label className="label">Collection / Category</label>
              <select name="category" value={form.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Books">Books</option>
                <option value="Home">Home</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label className="label">Price (USD)</label>
                <div style={{ position: 'relative' }}>
                  <DollarSign size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" style={{ paddingLeft: '32px' }} required />
                </div>
              </div>
              <div className="form-group">
                <label className="label">Available Units</label>
                <div style={{ position: 'relative' }}>
                  <Layers size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="0" style={{ paddingLeft: '32px' }} required />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="label">Product Media</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  name="imageUrl" 
                  value={form.imageUrl} 
                  onChange={handleChange} 
                  placeholder="URL or Upload" 
                  style={{ flex: 1 }}
                />
                <label className="btn btn-secondary" style={{ cursor: 'pointer', padding: '0 1rem' }}>
                  <Upload size={20} />
                  <input type="file" onChange={handleFileUpload} hidden />
                </label>
              </div>
              
              {uploading && (
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: 'var(--primary-color)', width: `${uploadProgress}%`, transition: 'width 0.3s' }}></div>
                  </div>
                  <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', textAlign: 'right', fontWeight: 700 }}>{uploadProgress}%</p>
                </div>
              )}

              <div style={{ 
                marginTop: '1.5rem', 
                border: '2px dashed var(--border-color)', 
                borderRadius: 'var(--radius)', 
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: '#f8fafc'
              }}>
                {form.imageUrl ? (
                  <img src={getImageUrl(form.imageUrl)} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <ImageIcon size={48} style={{ opacity: 0.2, marginBottom: '0.5rem' }} />
                    <p style={{ fontSize: '0.875rem' }}>No image selected</p>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="label">Rich Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe product features..." rows="4" required />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button className="btn btn-primary" type="submit" style={{ flex: 1, height: '48px' }}>
                {editingId ? 'Save Changes' : 'Create Product'}
              </button>
              {editingId && (
                <button className="btn btn-secondary" type="button" onClick={() => { setEditingId(null); setForm({ name: '', description: '', price: '', category: '', imageUrl: '', stock: '' }); }} style={{ height: '48px' }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Improved List Grid */}
        <div>
          {loading ? (
            <Loader />
          ) : (
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {products.map((product) => (
                <div className="product-card" key={product._id} style={{ height: 'fit-content' }}>
                  <div className="product-image-container" style={{ aspectRatio: '16/10' }}>
                    <img 
                      src={getImageUrl(product.imageUrl)} 
                      alt={product.name} 
                      className="product-image"
                      onError={(e) => e.target.src = 'https://via.placeholder.com/400x300?text=Broken+Image'}
                    />
                    <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '5px' }}>
                      <button className="btn" style={{ background: 'white', padding: '8px', color: 'var(--text-main)' }} onClick={() => handleEdit(product)}>
                        <Edit3 size={16} />
                      </button>
                      <button className="btn" style={{ background: '#fee2e2', padding: '8px', color: 'var(--error)' }} onClick={() => handleDelete(product._id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="product-card-body" style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <span className="product-category-badge">{product.category}</span>
                      <span className={`badge ${product.stock > 0 ? 'badge-delivered' : 'badge-pending'}`}>
                        {product.stock} units
                      </span>
                    </div>
                    <h3 className="product-name" style={{ fontSize: '1rem', minHeight: '2.6em' }}>{product.name}</h3>
                    <p style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--primary-color)' }}>
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
              {products.length === 0 && (
                <div style={{ gridColumn: '1 / -1', padding: '5rem', textAlign: 'center', background: 'white', borderRadius: 'var(--radius)', border: '1px dashed var(--border-color)' }}>
                  <Package size={64} style={{ marginBottom: '1rem', opacity: 0.1, margin: '0 auto' }} />
                  <p style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Warehouse is empty.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductManagementPage;
