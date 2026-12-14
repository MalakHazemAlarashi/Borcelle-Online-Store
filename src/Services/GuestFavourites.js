

import { FavouriteService } from "./Shopservice"
const KEY = "guest_favourites"

export const GuestFavourites = {
    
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

    
    isFavourite: function (productId) {
        return GuestFavourites.getAll().some((item) => item.id === productId)
    },

    
    add: function (product) {
        if (GuestFavourites.isFavourite(product.id)) {
            return
        }

        const list = GuestFavourites.getAll()

        list.push({
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            category: product.category ? { name: product.category.name } : null,
            is_favorite: true
        })

        localStorage.setItem(KEY, JSON.stringify(list))
    },

    
    remove: function (productId) {
        const list = GuestFavourites.getAll().filter((item) => item.id !== productId)
        localStorage.setItem(KEY, JSON.stringify(list))
    },

    
    clear: function () {
        localStorage.removeItem(KEY)
    },

        
    moveToAccount: async function () {
        const list = GuestFavourites.getAll()

        for (const item of list) {
            try {
                await FavouriteService.AddFavouriteService(item.id)
            } catch {
                
            }
        }

        
        GuestFavourites.clear()
    },
}
