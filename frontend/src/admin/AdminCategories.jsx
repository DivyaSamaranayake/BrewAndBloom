
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Plus, Search, Edit3, Trash2, X, Coffee, Package,
} from 'lucide-react'
import toast from 'react-hot-toast'

const initialCategories = [
  {
    id: 1,
    name: 'Hot Coffee',
    description: 'Freshly brewed hot coffee beverages.',
    products: 4,
  },
  {
    id: 2,
    name: 'Iced Coffee',
    description: 'Refreshing chilled coffee beverages.',
    products: 2,
  },
  {
    id: 3,
    name: 'Special Drinks',
    description: 'Unique signature drinks and seasonal specials.',
    products: 2,
  },
]

function AdminCategories() {
  const [categories, setCategories] = useState(initialCategories)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
  })

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const openAddModal = () => {
    setEditingCategory(null)
    setFormData({ name: '', description: '' })
    setShowModal(true)
  }

  const openEditModal = (category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description,
    })
    setShowModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedName = formData.name.trim()

    if (!trimmedName) {
      toast.error('Please enter a category name.')
      return
    }

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmedName.toLowerCase() &&
        category.id !== editingCategory?.id
    )

    if (duplicate) {
      toast.error('This category already exists.')
      return
    }

    if (editingCategory) {
      setCategories((current) =>
        current.map((category) =>
          category.id === editingCategory.id
            ? { ...category, ...formData, name: trimmedName }
            : category
        )
      )
      toast.success('Category updated successfully!')
    } else {
      const newCategory = {
        id: Date.now(),
        name: trimmedName,
        description: formData.description.trim(),
        products: 0,
      }

      setCategories((current) => [...current, newCategory])
      toast.success('Category added successfully!')
    }

    setShowModal(false)
    setFormData({ name: '', description: '' })
  }

  const deleteCategory = (id) => {
    const category = categories.find((item) => item.id === id)

    if (category.products > 0) {
      toast.error('This category has products and cannot be deleted yet.')
      return
    }

    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories((current) =>
        current.filter((item) => item.id !== id)
      )
      toast.success('Category deleted successfully!')
    }
  }

  return (
    <div className="min-h-screen bg-[#F5EBDD] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#B77945]">
              Brew & Bloom Administration
            </p>
            <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#241710] md:text-4xl">
              Category Management
            </h1>
            <p className="mt-2 text-sm text-[#75685F]">
              Organise and manage your coffee shop product categories.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-full bg-[#241710] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B77945]"
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>

        <div className="mb-7 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#75685F]">Total Categories</p>
                <h2 className="mt-2 text-3xl font-bold text-[#241710]">
                  {categories.length}
                </h2>
              </div>
              <div className="rounded-xl bg-[#F5EBDD] p-4 text-[#B77945]">
                <Coffee size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#75685F]">Products Assigned</p>
                <h2 className="mt-2 text-3xl font-bold text-[#241710]">
                  {categories.reduce(
                    (total, category) => total + category.products,
                    0
                  )}
                </h2>
              </div>
              <div className="rounded-xl bg-[#F5EBDD] p-4 text-[#63734B]">
                <Package size={25} />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8D82]"
            />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#E9DED2] bg-[#FDFBF8] py-3 pl-12 pr-4 text-sm outline-none focus:border-[#B77945]"
            />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl border border-[#E9DED2] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex items-start justify-between">
                <div className="rounded-xl bg-[#F5EBDD] p-3 text-[#B77945]">
                  <Coffee size={25} />
                </div>

                <span className="rounded-full bg-[#EDF1E8] px-3 py-1 text-xs font-semibold text-[#63734B]">
                  {category.products} Products
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#241710]">
                {category.name}
              </h3>

              <p className="mt-2 min-h-12 text-sm leading-6 text-[#75685F]">
                {category.description || 'No description provided.'}
              </p>

              <div className="mt-6 flex gap-3 border-t border-[#F0E8DF] pt-4">
                <button
                  onClick={() => openEditModal(category)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F5EBDD] py-2.5 text-sm font-semibold text-[#241710] transition hover:bg-[#E9D8C5]"
                >
                  <Edit3 size={15} />
                  Edit
                </button>

                <button
                  onClick={() => deleteCategory(category.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="rounded-2xl bg-white px-5 py-16 text-center">
            <Coffee size={35} className="mx-auto mb-4 text-[#B77945]" />
            <h3 className="text-lg font-bold text-[#241710]">
              No categories found
            </h3>
            <p className="mt-2 text-sm text-[#75685F]">
              Try another search or add a new category.
            </p>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#241710]">
                  {editingCategory ? 'Edit Category' : 'Add New Category'}
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-full p-2 text-[#75685F] transition hover:bg-[#F5EBDD]"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#241710]">
                    Category Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g. Hot Coffee"
                    className="w-full rounded-xl border border-[#E9DED2] px-4 py-3 text-sm outline-none focus:border-[#B77945]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#241710]">
                    Description
                  </label>
                  <textarea
                    rows="4"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe this category..."
                    className="w-full resize-none rounded-xl border border-[#E9DED2] px-4 py-3 text-sm outline-none focus:border-[#B77945]"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 rounded-full border border-[#E9DED2] py-3 text-sm font-semibold text-[#241710] transition hover:bg-[#F5EBDD]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 rounded-full bg-[#241710] py-3 text-sm font-semibold text-white transition hover:bg-[#B77945]"
                  >
                    {editingCategory ? 'Save Changes' : 'Add Category'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminCategories
