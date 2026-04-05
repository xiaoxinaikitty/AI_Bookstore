import { useEffect, useMemo, useState } from 'react'
import { UserMallContext } from '@/app/providers/user-mall-context'
import {
  cartItems as initialCartItems,
  favoriteBooks as initialFavoriteBooks,
  userBooks,
  userOrders as initialUserOrders,
} from '@/data/user'

function getStoredState() {
  const raw = window.localStorage.getItem('ai-bookstore-user-mall')

  if (!raw) {
    return {
      favorites: initialFavoriteBooks,
      cart: initialCartItems,
      orders: initialUserOrders,
      lastOrder: null,
    }
  }

  try {
    return JSON.parse(raw)
  } catch {
    return {
      favorites: initialFavoriteBooks,
      cart: initialCartItems,
      orders: initialUserOrders,
      lastOrder: null,
    }
  }
}

function createOrderNo() {
  const timestamp = Date.now().toString().slice(-8)

  return `UB${timestamp}`
}

function UserMallProvider({ children }) {
  const [state, setState] = useState(() => getStoredState())

  useEffect(() => {
    window.localStorage.setItem('ai-bookstore-user-mall', JSON.stringify(state))
  }, [state])

  const value = useMemo(
    () => ({
      books: userBooks,
      favorites: state.favorites,
      cart: state.cart,
      orders: state.orders,
      lastOrder: state.lastOrder,
      isFavorite(bookId) {
        return state.favorites.some((item) => item.id === bookId)
      },
      getBookById(bookId) {
        return userBooks.find((item) => item.id === bookId) ?? userBooks[0]
      },
      addFavorite(bookId) {
        setState((current) => {
          if (current.favorites.some((item) => item.id === bookId)) {
            return current
          }

          const book = userBooks.find((item) => item.id === bookId)

          if (!book) {
            return current
          }

          return {
            ...current,
            favorites: [
              ...current.favorites,
              {
                id: book.id,
                name: book.name,
                author: book.author,
                price: book.price,
                note: `来自《${book.name}》详情页的收藏记录`,
              },
            ],
          }
        })
      },
      removeFavorite(bookId) {
        setState((current) => ({
          ...current,
          favorites: current.favorites.filter((item) => item.id !== bookId),
        }))
      },
      addToCart(bookId) {
        setState((current) => {
          const existing = current.cart.find((item) => item.id === bookId)

          if (existing) {
            return {
              ...current,
              cart: current.cart.map((item) =>
                item.id === bookId
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                      total: (Number(item.price) * (item.quantity + 1)).toFixed(2),
                    }
                  : item,
              ),
            }
          }

          const book = userBooks.find((item) => item.id === bookId)

          if (!book) {
            return current
          }

          return {
            ...current,
            cart: [
              ...current.cart,
              {
                id: book.id,
                name: book.name,
                author: book.author,
                price: book.price,
                quantity: 1,
                total: Number(book.price).toFixed(2),
              },
            ],
          }
        })
      },
      updateCartQuantity(bookId, quantity) {
        const nextQuantity = Math.max(1, quantity)

        setState((current) => ({
          ...current,
          cart: current.cart.map((item) =>
            item.id === bookId
              ? {
                  ...item,
                  quantity: nextQuantity,
                  total: (Number(item.price) * nextQuantity).toFixed(2),
                }
              : item,
          ),
        }))
      },
      removeCartItem(bookId) {
        setState((current) => ({
          ...current,
          cart: current.cart.filter((item) => item.id !== bookId),
        }))
      },
      createOrder({ address, paymentType }) {
        let createdOrder = null

        setState((current) => {
          const amount = current.cart
            .reduce((sum, item) => sum + Number(item.total), 0)
            .toFixed(2)

          createdOrder = {
            orderNo: createOrderNo(),
            items: current.cart.map((item) => item.name).join(' / '),
            amount,
            status: '待发货',
            createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
            address,
            paymentType,
          }

          return {
            ...current,
            orders: [createdOrder, ...current.orders],
            cart: [],
            lastOrder: createdOrder,
          }
        })

        return createdOrder
      },
      clearLastOrder() {
        setState((current) => ({
          ...current,
          lastOrder: null,
        }))
      },
    }),
    [state],
  )

  return <UserMallContext.Provider value={value}>{children}</UserMallContext.Provider>
}

export default UserMallProvider
