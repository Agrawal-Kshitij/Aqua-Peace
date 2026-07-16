import { useEffect, useState } from 'react';
import { Edit2, Trash2, Plus, X, Upload } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { adminAPI, productAPI } from '../services/api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});
  const [editingProductId, setEditingProductId] = useState(null);
  const [editingData, setEditingData] = useState({});
  const [page, setPage] = useState(1);
  const [uploadingId, setUploadingId] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllProducts({ page, limit: 10 });
      if (response.data && response.data.data) {
        setProducts(response.data.data.products || []);
        setPagination(response.data.data.pagination || {});
      }
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditStart = (product) => {
    setEditingProductId(product._id);
    setEditingData({
      wholesalePrice: product.wholesalePrice,
      isAvailable: product.isAvailable,
      description: product.description,
    });
  };

  const handleImageSelect = (e, productId) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Only JPG, JPEG, PNG and WEBP images are allowed');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }

    // Preview image
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage({ file, productId, preview: e.target.result });
    };
    reader.readAsDataURL(file);
  };

  const handleUploadImage = async () => {
    if (!previewImage) return;

    try {
      setUploadingId(previewImage.productId);
      setUploadProgress(0);

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 20, 90));
      }, 200);

      await productAPI.uploadImage(previewImage.productId, previewImage.file);

      clearInterval(progressInterval);
      setUploadProgress(100);

      // Refresh products after a short delay
      setTimeout(() => {
        setPreviewImage(null);
        setUploadingId(null);
        setUploadProgress(0);
        fetchProducts();
      }, 500);
    } catch (err) {
      console.error('Upload failed:', err);
      alert('Failed to upload image');
      setUploadingId(null);
      setUploadProgress(0);
    }
  };

  const handleSaveProduct = async () => {
    try {
      await productAPI.updateProduct(editingProductId, editingData);
      setEditingProductId(null);
      fetchProducts();
    } catch (err) {
      console.error('Failed to update product:', err);
      alert('Failed to update product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.deleteProduct(productId);
        fetchProducts();
      } catch (err) {
        console.error('Failed to delete product:', err);
        alert('Failed to delete product');
      }
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Loading products...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-600 mt-1">Manage product inventory and pricing</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Plus size={20} />
            Add Product
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Image Upload Preview Modal */}
        {previewImage && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Upload Product Image</h3>
                <button
                  onClick={() => setPreviewImage(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mb-4">
                <img
                  src={previewImage.preview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg mb-3"
                />
                <p className="text-sm text-gray-600 text-center mb-3">
                  This image will replace the current product image
                </p>
              </div>

              {uploadingId === previewImage.productId && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Uploading...</span>
                    <span className="text-sm text-gray-600">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleUploadImage}
                  disabled={uploadingId === previewImage.productId}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-400 flex items-center justify-center gap-2"
                >
                  <Upload size={16} />
                  {uploadingId === previewImage.productId ? 'Uploading...' : 'Upload'}
                </button>
                <button
                  onClick={() => setPreviewImage(null)}
                  disabled={uploadingId === previewImage.productId}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.length > 0 ? (
            products.map((product) =>
              editingProductId === product._id ? (
                <div key={product._id} className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price (Wholesale)
                      </label>
                      <input
                        type="number"
                        value={editingData.wholesalePrice}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            wholesalePrice: parseFloat(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        value={editingData.description}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            description: e.target.value,
                          })
                        }
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingData.isAvailable}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            isAvailable: e.target.checked,
                          })
                        }
                        className="w-4 h-4"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        Available
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveProduct}
                        className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingProductId(null)}
                        className="flex-1 px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 text-sm font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={product._id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition">
                  <div className="relative h-40 bg-gray-100 flex items-center justify-center group">
                    {product.image || product.cloudinary_url ? (
                      <>
                        <img
                          src={product.cloudinary_url || product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x300?text=Image+Error';
                          }}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <label className="px-3 py-2 bg-white text-blue-600 rounded-lg font-medium cursor-pointer flex items-center gap-1">
                            <Upload size={16} />
                            Change
                            <input
                              type="file"
                              accept="image/jpeg,image/jpg,image/png,image/webp"
                              onChange={(e) => handleImageSelect(e, product._id)}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </>
                    ) : (
                      <label className="flex flex-col items-center gap-2 cursor-pointer hover:text-blue-600">
                        <Upload size={24} />
                        <span className="text-sm text-gray-600">Upload Image</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,image/webp"
                          onChange={(e) => handleImageSelect(e, product._id)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-gray-600">Price</p>
                        <p className="text-lg font-bold text-blue-600">
                          ₹{product.wholesalePrice}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-600">Status</p>
                        <p
                          className={`text-sm font-medium ${
                            product.isAvailable
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {product.isAvailable
                            ? 'Available'
                            : 'Unavailable'}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditStart(product)}
                        className="flex-1 px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 flex items-center justify-center gap-1 text-sm font-medium"
                      >
                        <Edit2 size={16} />
                        Edit
                      </button>
                      <button
                        onClick={() =>
                          handleDeleteProduct(product._id)
                        }
                        className="flex-1 px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 flex items-center justify-center gap-1 text-sm font-medium"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )
            )
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No products found
            </div>
          )}
        </div>

        {/* Pagination */}
        {pagination.pages && pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-sm text-gray-600">
              Page {page} of {pagination.pages}
            </span>
            <button
              onClick={() => setPage(Math.min(pagination.pages, page + 1))}
              disabled={page === pagination.pages}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
