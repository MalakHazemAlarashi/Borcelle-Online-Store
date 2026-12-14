import { API_Config } from "../Config/API-Config"


const buildAdminHeaders = () => {
    const headers = { "Accept": "application/json" }
    const token = localStorage.getItem("admin_token")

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


const checkToken = (res) => {
    if (res.status === 401) {
        localStorage.removeItem("admin_token")
        localStorage.removeItem("admin_info")
        window.location.href = "/dashboard/login"
        throw new Error("Your login has finished. Please log in again.")
    }
}

export const AdminService = {
    
    LoginService: async function (email, password) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/login`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: password })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Login failed")
        }

        return data.data
    },

    
    LogoutService: async function () {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/logout`
        const res = await fetch(url, { method: "POST", headers: buildAdminHeaders() })

        if (!res.ok) {
            throw new Error("Could not log out from the server")
        }
    },

    
    GetOrdersService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/order${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the orders")
        }

        return data
    },
    
    GetOrderDetailsService: async function (orderId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/order/${orderId}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the order")
        }

        return data
    },

    
    CreateOrderService: async function (order) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/order`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(order)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not create the order")
        }

        return data
    },

    
    UpdateOrderStatusService: async function (orderId, statusNumber) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/order/${orderId}`
        const res = await fetch(url, {
            method: "PUT",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ status: statusNumber })
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update the order")
        }

        return data
    },

    DeleteOrderService: async function (orderId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/order/${orderId}`
        const res = await fetch(url, { method: "DELETE", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not delete the order")
        }

        return data
    },

    
    GetCategoriesService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/category${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the categories")
        }

        return data
    },
    
    AddCategoryService: async function (category) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/category`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(category)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the category")
        }

        return data
    },

    
    UpdateCategoryService: async function (categoryId, category) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/category/${categoryId}`
        const res = await fetch(url, {
            method: "PUT",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(category)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update the category")
        }

        return data
    },

    DeleteCategoryService: async function (categoryId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/category/${categoryId}`
        const res = await fetch(url, { method: "DELETE", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not delete the category")
        }

        return data
    },

    
    GetCitiesService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/city${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the cities")
        }

        return data
    },

    
    GetCityDetailsService: async function (cityId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/city/${cityId}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the city")
        }

        return data
    },

    
    AddCityService: async function (city) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/city`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(city)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the city")
        }

        return data
    },

    
    UpdateCityService: async function (cityId, city) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/city/${cityId}`
        const res = await fetch(url, {
            method: "PUT",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(city)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update the city")
        }

        return data
    },

    DeleteCityService: async function (cityId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/city/${cityId}`
        const res = await fetch(url, { method: "DELETE", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not delete the city")
        }

        return data
    },

    
    
    GetMunicipalsService: async function () {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/municipal`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the municipals")
        }

        return data
    },

    
    GetMunicipalDetailsService: async function (municipalId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/municipal/${municipalId}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the municipal")
        }

        return data
    },

    
    AddMunicipalService: async function (municipal) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/municipal`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(municipal)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the municipal")
        }

        return data
    },

    
    UpdateMunicipalService: async function (municipalId, municipal) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/municipal/${municipalId}`
        const res = await fetch(url, {
            method: "PUT",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(municipal)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update the municipal")
        }

        return data
    },

    DeleteMunicipalService: async function (municipalId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/municipal/${municipalId}`
        const res = await fetch(url, { method: "DELETE", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not delete the municipal")
        }

        return data
    },


        GetBrandsService: async function () {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/brand`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the brands")
        }

        return data
    },

    
    AddBrandService: async function (brand) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/brand`
        const res = await fetch(url, {
            method: "POST",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(brand)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the brand")
        }

        return data
    },

    
    UpdateBrandService: async function (brandId, brand) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/brand/${brandId}`
        const res = await fetch(url, {
            method: "PUT",
            headers: { ...buildAdminHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(brand)
        })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update the brand")
        }

        return data
    },

    DeleteBrandService: async function (brandId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/brand/${brandId}`
        const res = await fetch(url, { method: "DELETE", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not delete the brand")
        }

        return data
    },




        
    GetCategoryDetailsService: async function (categoryId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/category/${categoryId}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the category")
        }

        return data
    },






        
    GetProductsService: async function (params) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/product${buildQuery(params)}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the products")
        }

        return data
    },

    
    AddProductService: async function (product) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/product`
        const res = await fetch(url, { method: "POST", headers: buildAdminHeaders(), body: product })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not add the product")
        }

        return data
    },

    
    UpdateProductService: async function (productId, product) {
        product.append("_method", "PUT")

        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/product/${productId}`
        const res = await fetch(url, { method: "POST", headers: buildAdminHeaders(), body: product })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not update the product")
        }

        return data
    },

    DeleteProductService: async function (productId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/product/${productId}`
        const res = await fetch(url, { method: "DELETE", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not delete the product")
        }

        return data
    },





        
    GetProductDetailsService: async function (productId) {
        const url = `${API_Config.BASE_URL}/${API_Config.ENDPOINTS.ADMIN}/product/${productId}`
        const res = await fetch(url, { method: "GET", headers: buildAdminHeaders() })
        checkToken(res)
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not load the product")
        }

        return data
    },
}


