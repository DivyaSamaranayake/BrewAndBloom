
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Coffee,
  X,
  Package,
  Eye,
  EyeOff,
} from 'lucide-react'
import toast from 'react-hot-toast'

function AdminProducts() {
  const initialProducts = [
    {
      id: 1,
      name: 'Caramel Latte',
      category: 'Hot Coffee',
      price: 1250,
      stock: 45,
      available: true,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
    },
    {
      id: 2,
      name: 'Iced Mocha',
      category: 'Iced Coffee',
      price: 1450,
      stock: 32,
      available: true,
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400',
    },
    {
      id: 3,
      name: 'Cappuccino',
      category: 'Hot Coffee',
      price: 950,
      stock: 28,
      available: true,
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400',
    },
    {
      id: 4,
      name: 'Vanilla Cold Brew',
      category: 'Iced Coffee',
      price: 1350,
      stock: 0,
      available: false,
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400',
    },
    {
      id: 5,
      name: 'Americano',
      category: 'Hot Coffee',
      price: 850,
      stock: 50,
      available: true,
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400',
    },
    {
      id: 6,
      name: 'Special Matcha Latte',
      category: 'Special Drinks',
      price: 1550,
      stock: 18,
      available: true,
      image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400',
    },
  ]

  const [products, setProducts] = useState(initialProducts)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  const emptyForm = {
    name: '',
    category: 'Hot Coffee',
    price: '',
    stock: '',
    image: '',
  }

  const [formData, setFormData] = useState(emptyForm)

  const categories = [
    'All',
    'Hot Coffee',
    'Iced Coffee',
    'Special Drinks',
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      activeCategory === 'All' ||
      product.category === activeCategory

    return matchesSearch && matchesCategory
  })

  const openAddForm = () => {
    setEditingProduct(null)
    setFormData(emptyForm)
    setShowForm(true)
  }

  const openEditForm = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      image: product.image,
    })
    setShowForm(true)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const productData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: formData.image.trim() ||
        'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
      available: Number(formData.stock) > 0,
    }

    if (editingProduct) {
      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...productData }
            : product
        )
      )

      toast.success('Product updated successfully!')
    } else {
      const newProduct = {
        id: Date.now(),
        ...productData,
      }

      setProducts((currentProducts) => [
        newProduct,
        ...currentProducts,
      ])

      toast.success('Product added successfully!')
    }

    setShowForm(false)
    setEditingProduct(null)
    setFormData(emptyForm)
  }

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmed) return

    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id)
    )

    toast.success('Product deleted successfully!')
  }

  const toggleAvailability = (id) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id
          ? { ...product, available: !product.available }
          : product
      )
    )

    toast.success('Product availability updated!')
  }

  const totalProducts = products.length
  const availableProducts = products.filter(
    (product) => product.available
  ).length
  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length

  return (
    <main className="min-h-screen bg-[#F7F5F1] p-5 md:p-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-wrap justify-between items-center gap-5 mb-9">

          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-[#B77945] font-semibold mb-3">
              Store Management
            </p>

            <h1 className="font-serif text-3xl md:text-4xl text-[#241710]">
              Product Management
            </h1>

            <p className="text-sm text-[#8B7B70] mt-3">
              Manage your coffee menu, prices and product availability.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-[#241710] text-white px-6 py-3.5 rounded-xl text-sm font-medium hover:bg-[#B77945] transition-colors"
          >
            <Plus size={19} />
            Add New Product
          </button>

        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-3 gap-5 mb-9">

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#241710]/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7B70]">Total Products</p>
                <h2 className="text-3xl font-semibold text-[#241710] mt-2">
                  {totalProducts}
                </h2>
              </div>

              <div className="w-12 h-12 bg-[#F5EBDD] rounded-xl flex items-center justify-center text-[#B77945]">
                <Package size={23} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#241710]/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7B70]">Available Products</p>
                <h2 className="text-3xl font-semibold text-green-600 mt-2">
                  {availableProducts}
                </h2>
              </div>

              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <Eye size={23} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#241710]/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8B7B70]">Out of Stock</p>
                <h2 className="text-3xl font-semibold text-red-500 mt-2">
                  {outOfStock}
                </h2>
              </div>

              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500">
                <Coffee size={23} />
              </div>
            </div>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-[#241710]/5 mb-7">

          <div className="flex flex-col lg:flex-row justify-between gap-5">

            <div className="relative w-full lg:max-w-sm">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3988F]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-[#F7F5F1] border border-[#241710]/10 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#B77945]"
              />

            </div>

            <div className="flex flex-wrap gap-2">

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-[#241710] text-white'
                      : 'bg-[#F7F5F1] text-[#6B5B50] hover:bg-[#F5EBDD]'
                  }`}
                >
                  {category}
                </button>
              ))}

            </div>

          </div>

        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#241710]/5 overflow-hidden">

          <div className="p-6 border-b border-[#241710]/5">
            <h2 className="font-serif text-xl text-[#241710]">
              All Products
            </h2>

            <p className="text-xs text-[#8B7B70] mt-2">
              Showing {filteredProducts.length} of {totalProducts} products
            </p>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left">

              <thead className="bg-[#F7F5F1] text-xs uppercase tracking-wider text-[#8B7B70]">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Availability</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#241710]/5">

                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-[#F7F5F1]/60 transition-colors"
                  >

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-14 h-14 rounded-xl object-cover"
                        />

                        <span className="font-medium text-sm text-[#241710]">
                          {product.name}
                        </span>

                      </div>

                    </td>

                    <td className="px-6 py-5 text-sm text-[#6B5B50]">
                      {product.category}
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-[#241710]">
                      LKR {product.price.toLocaleString()}
                    </td>

                    <td className="px-6 py-5 text-sm text-[#6B5B50]">
                      {product.stock}
                    </td>

                    <td className="px-6 py-5">

                      <span className={`text-xs font-semibold px-3 py-2 rounded-full ${
                        product.available
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {product.available ? 'Available' : 'Unavailable'}
                      </span>

                    </td>

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2">

                        <button
                          onClick={() => openEditForm(product)}
                          title="Edit product"
                          className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                        >
                          <Edit3 size={17} />
                        </button>

                        <button
                          onClick={() => toggleAvailability(product.id)}
                          title="Toggle availability"
                          className="w-9 h-9 flex items-center justify-center rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 transition-colors"
                        >
                          {product.available
                            ? <EyeOff size={17} />
                            : <Eye size={17} />
                          }
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          title="Delete product"
                          className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <Coffee size={35} className="mx-auto text-[#B77945] mb-4" />
                <h3 className="font-serif text-xl text-[#241710]">
                  No Products Found
                </h3>
                <p className="text-sm text-[#8B7B70] mt-2">
                  Try another search or category.
                </p>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Add / Edit Product Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl w-full max-w-xl p-7 md:p-9 my-auto"
          >

            <div className="flex justify-between items-center mb-7">

              <div>
                <h2 className="font-serif text-2xl text-[#241710]">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>

                <p className="text-sm text-[#8B7B70] mt-2">
                  Enter your product information below.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="w-10 h-10 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#241710] hover:bg-[#E8D7C5]"
                aria-label="Close form"
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-medium text-[#514237] mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                  className="w-full border border-[#241710]/15 rounded-xl px-4 py-3.5 outline-none focus:border-[#B77945]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#514237] mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-[#241710]/15 rounded-xl px-4 py-3.5 outline-none focus:border-[#B77945] bg-white"
                >
                  <option>Hot Coffee</option>
                  <option>Iced Coffee</option>
                  <option>Special Drinks</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-medium text-[#514237] mb-2">
                    Price (LKR)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="e.g. 1250"
                    min="1"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl px-4 py-3.5 outline-none focus:border-[#B77945]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#514237] mb-2">
                    Stock Quantity
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="e.g. 25"
                    min="0"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl px-4 py-3.5 outline-none focus:border-[#B77945]"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-medium text-[#514237] mb-2">
                  Product Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/coffee.jpg"
                  className="w-full border border-[#241710]/15 rounded-xl px-4 py-3.5 outline-none focus:border-[#B77945]"
                />

                <p className="text-xs text-[#A3988F] mt-2">
                  Optional. Leave empty to use the default coffee image.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-[#241710]/15 text-[#6B5B50] py-3.5 rounded-xl hover:bg-[#F7F5F1] transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#241710] text-white py-3.5 rounded-xl hover:bg-[#B77945] transition-colors"
                >
                  {editingProduct ? 'Save Changes' : 'Add Product'}
                </button>

              </div>

            </form>

          </motion.div>
        </div>
      )}

    </main>
  )
}

export default AdminProducts
