import { API_Config } from "../Config/API-Config"


const buildHeaders = () => {
    const headers = { "Accept": "application/json" }
    const token = localStorage.getItem("token")

    if (token) {
        headers["Authorization"] = `Bearer ${token}`
    }

    return headers
}



const buildQuery = (params = {}) => {
    const query = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
            query.append(key, value)
        }
    })

    const text = query.toString()
    return text ? `?${text}` : ""
}

export const ShopService = {
    GetCategoriesService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.CATEGORY}${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load categories")
        }

        return data
    },

    GetProductsService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.PRODUCT}${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load products")
        }

        return data
    },

    GetProductDetailsService: async function (id) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.PRODUCT}/${id}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load product")
        }

        return data
    },
}

export const CartService = {
    GetCartService: async function () {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.CART}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the cart")
        }

        return data
    },

    AddToCartService: async function (productId, quantity) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.CART}`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ product_id: productId, quantity: quantity })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the product to the cart")
        }

        return data
    },

    RemoveFromCartService: async function (cartItemId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.CART}/${cartItemId}`
        const res = await fetch(url, { method: "DELETE", headers: buildHeaders() })

        if (!res.ok) {
            throw new Error("Could not remove the item from the cart")
        }
    },
}

export const OrderService = {
    PlaceOrderService: async function (order) {
        
        if (!order.address_id) {
            throw new Error("Please select a valid shipping address before confirming payment.")
        }

        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ORDER}`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(order)
        })
        
        let data;
        try {
            data = await res.json()
        } catch {
            throw new Error("Server error: The server returned an invalid response.")
        }

        
        if (!res.ok || data.code !== 1) {
            console.error("Order API Error Details:", data)
            
            
            const errorMessage = data.message || data.error || "Could not place the order. Please try again.";
            throw new Error(errorMessage)
        }

        return data
    },

    GetOrdersService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ORDER}${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load your orders")
        }

        return data
    },

    GetOrderService: async function (id) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ORDER}/${id}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the order")
        }

        return data
    },

    CancelOrderService: async function (id, comment) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ORDER}/${id}`
        const res = await fetch(url, {
            method: "DELETE",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ comment: comment })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not cancel the order")
        }

        return data
    },
}

export const FavouriteService = {
    GetFavouritesService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.FAVORITE}${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load your favourites")
        }

        return data
    },

    AddFavouriteService: async function (productId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.FAVORITE}`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ product_id: productId })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the product to your favourites")
        }

        return data
    },

    RemoveFavouriteService: async function (productId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.FAVORITE}/${productId}`
        const res = await fetch(url, { method: "DELETE", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not remove the product from your favourites")
        }

        return data
    },
}

export const ContactService = {
    SendMessageService: async function (email, message) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.CONTACT}`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ type: "EMAIL", email: email, message: message })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not send your message")
        }

        return data
    },
}

export const SettingService = {
    GetSettingService: async function (key) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.SETTING}/${key}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the page")
        }

        return data
    },
}

export const ProfileService = {
    UpdateProfileService: async function (profile) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.PROFILE}`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(profile)
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update your profile")
        }

        return data
    },
}

export const MyProductService = {
    AddProductService: async function (formData) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.PRODUCT}`
        const res = await fetch(url, { method: "POST", headers: buildHeaders(), body: formData })
        const data = await res.json()


        if (data.code !== 1) {
            throw new Error(data.message || "Could not save the product")
        }

        return data
    },

    GetMyProductsService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.PRODUCT}${buildQuery({ ...params, mine: 1 })}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load your products")
        }

        return data
    },
}

export const AddressService = {
    GetAddressesService: async function () {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADDRESS}`
        const res = await fetch(url, { method: "GET", headers: buildHeaders() })
        const data = await res.json()


        if (data.code !== 1) {
            throw new Error(data.message || "Could not load your addresses")
        }

        return data
    },

    AddAddressService: async function (address) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADDRESS}`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(address)
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not save the address")
        }

        return data
    },

    DeleteAddressService: async function (addressId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADDRESS}/${addressId}`
        const res = await fetch(url, { method: "DELETE", headers: buildHeaders() })

        if (!res.ok) {
            throw new Error("Could not delete the address. It may be used by an order.")
        }
    },
}
