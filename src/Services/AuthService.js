import { API_Config } from "../Config/API-Config"

export const AuthService = {
    LoginService: async function (phone) {
        const res = await fetch(`${API_Config.BASE_URL}/${API_Config.ENDPOINTS.LOGIN}`, {
            method: "POST",
             headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
            body: JSON.stringify({ phone })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Login failed")
        }

        return data.data
    },

    VerifyService: async function (phone, otp) {
        const res = await fetch(`${API_Config.BASE_URL}/${API_Config.ENDPOINTS.VERIFY}`, {
            method: "POST",
             headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
            body: JSON.stringify({ phone, otp })
        })
        const data = await res.json()

        if (data.code !== 1) {
            if (data.errors) {
                const firstFieldErrors = data.errors.otp
                throw new Error(firstFieldErrors[0])
            }
            throw new Error(data.message || "Sorry , Could not verify ")
        }

        return data.data
    },

    ResendService: async function (phone) {
        const res = await fetch(`${API_Config.BASE_URL}/${API_Config.ENDPOINTS.RESEND}`, {
            method: "POST",
             headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
            body: JSON.stringify({ phone })
        })
        const data = await res.json()

        if (data.code !== 1) {
            throw new Error(data.message || "Could not resend code")
        }

        return data.data
    },

    RegisterService: async function (name, email, phone, photoFile) {
        const formData = new FormData()
        formData.append("name", name)
        formData.append("email", email)
        formData.append("phone", phone)
        if (photoFile) {
            formData.append("image", photoFile)
        }

        const res = await fetch(`${API_Config.BASE_URL}/${API_Config.ENDPOINTS.REGISTER}`, {
            method: "POST",
            headers: {
                "Accept": "application/json",
            },
            body: formData
        })
        const data = await res.json()

        if (data.code !== 1) {
            if (data.errors) {
                throw new Error(Object.values(data.errors).flat().join(" • "))
            }
            throw new Error(data.message || "Registration failed")
        }

        return data.data
    },

    
    UpdateProfileService: async function (name, email, phone, photoFile) {
    const formData = new FormData()
    if (name) formData.append("name", name)
    if (email) formData.append("email", email)
    if (phone) formData.append("phone", phone)
    if (photoFile) formData.append("image", photoFile)

    const res = await fetch(`${API_Config.BASE_URL}/${API_Config.ENDPOINTS.PROFILE}`, {
        method: "POST",
        headers: {
            "Accept": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData
    })
    const data = await res.json()

    if (data.code !== 1) {
        if (data.errors) {
            const allErrors = Object.values(data.errors).flat()
            throw new Error(allErrors.join(" • "))
        }
        throw new Error(data.message || "Could not update profile")
    }

    return data.data
},}
