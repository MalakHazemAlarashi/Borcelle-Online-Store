


const KEY = "guest_cart"

export const GuestCart = {
    getAll: function () {
        const saved = localStorage.getItem(KEY)

        if (!saved) {
            return []
        }

        try {
            return JSON.parse(saved)
        } catch {
            return []
        }
    },

    
    setQuantity: function (product, quantity) {
        const list = GuestCart.getAll()
        const found = list.find((item) => item.product.id === product.id)

        if (found) {
            found.quantity = quantity
        } else {
            list.push({
                id: product.id,
                quantity: quantity,
                product: {
                    id: product.id,
                    name: product.name,
                    image: product.image,
                    price: Number(product.price)
                }
            })
        }

        localStorage.setItem(KEY, JSON.stringify(list))
        return list
    },

    
    remove: function (itemId) {
        const list = GuestCart.getAll().filter((item) => item.id !== itemId)
        localStorage.setItem(KEY, JSON.stringify(list))
        return list
    },

    clear: function () {
        localStorage.removeItem(KEY)
    },
}
