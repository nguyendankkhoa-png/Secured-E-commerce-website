import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

interface CartItem {
  id: string
  productId: string
  productName: string
  price: number
  quantity: number
  image: string
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const total = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  const fetchCart = async () => {
    try {
      const response = await axios.get('/api/cart')
      items.value = response.data.items
    } catch (error) {
      console.error('Error fetching cart:', error)
    }
  }

  const addToCart = async (productId: string, quantity: number) => {
    try {
      const response = await axios.post('/api/cart', { productId, quantity })
      items.value = response.data.items
    } catch (error) {
      console.error('Error adding to cart:', error)
      throw error
    }
  }

  const updateCartItem = async (itemId: string, quantity: number) => {
    try {
      const response = await axios.put(`/api/cart/${itemId}`, { quantity })
      items.value = response.data.items
    } catch (error) {
      console.error('Error updating cart item:', error)
      throw error
    }
  }

  const removeFromCart = async (itemId: string) => {
    try {
      const response = await axios.delete(`/api/cart/${itemId}`)
      items.value = response.data.items
    } catch (error) {
      console.error('Error removing from cart:', error)
      throw error
    }
  }

  const clearCart = () => {
    items.value = []
  }

  return {
    items,
    itemCount,
    total,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
  }
})
