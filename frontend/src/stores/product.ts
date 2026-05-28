import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  stock: number
  rating: number
}

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const currentProduct = ref<Product | null>(null)
  const loading = ref(false)

  const fetchProducts = async (filters?: { category?: string; search?: string }) => {
    loading.value = true
    try {
      const params = new URLSearchParams()
      if (filters?.category) params.append('category', filters.category)
      if (filters?.search) params.append('search', filters.search)

      const response = await axios.get(`/api/products?${params.toString()}`)
      products.value = response.data.products
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      loading.value = false
    }
  }

  const fetchProductById = async (id: string) => {
    loading.value = true
    try {
      const response = await axios.get(`/api/products/${id}`)
      currentProduct.value = response.data.product
      return response.data.product
    } catch (error) {
      console.error('Error fetching product:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    currentProduct,
    loading,
    fetchProducts,
    fetchProductById
  }
})
