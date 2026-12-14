import { useState, useEffect, useRef } from "react"
import { useNavigate, Navigate, Link } from "react-router"
import { Container } from "react-bootstrap"
import { FaCaretLeft } from "react-icons/fa"
import ProfileLayout from "../Layouts/ProfileLayout"
import { useAuth } from "../Contexts/AuthContext"
import { ShopService, MyProductService } from "../Services/Shopservice"

const AddProduct = () => {
    const navigateTo = useNavigate()
    const { isLoggedIn } = useAuth()

    
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [categoryId, setCategoryId] = useState("")

    
    const [imageFile, setImageFile] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    
    const fileInputRef = useRef(null)

    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)

    
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await ShopService.GetCategoriesService()
                setCategories(data.data)
            } catch (err) {
                setErrorMsg(err.message)
            }
        }

        loadCategories()
    }, [])

    const handleImageChange = (e) => {
        const file = e.target.files[0]

        
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview)
        }

        if (file) {
            setImageFile(file)
            setImagePreview(URL.createObjectURL(file))
        } else {
            setImageFile(null)
            setImagePreview(null)
        }
    }

    const clearForm = () => {
        setName("")
        setDescription("")
        setPrice("")
        setCategoryId("")
        setImageFile(null)
        setImagePreview(null)
        
        fileInputRef.current.value = ""
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg(null)
        setSuccessMsg(null)

        if (name.trim().length === 0) {
            setErrorMsg("Please write the name of the product.")
            return
        }
        if (price === "" || Number(price) <= 0) {
            setErrorMsg("Please write a price bigger than 0.")
            return
        }
        if (categoryId === "") {
            setErrorMsg("Please choose a category.")
            return
        }
        if (!imageFile) {
            setErrorMsg("Please choose a picture.")
            return
        }

        
        const formData = new FormData()
        formData.append("name", name.trim())
        formData.append("description", description.trim())
        formData.append("price", price)
        formData.append("category_id", categoryId)
        formData.append("image", imageFile)

        setLoading(true)

        try {
            await MyProductService.AddProductService(formData)
            setSuccessMsg("Your product has been added.")
            clearForm()
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setLoading(false)
        }
    }

    
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
    }

    return (
        <ProfileLayout>
            <Container className="py-4">
                <div
                    className="d-flex align-items-center gap-3 rounded-top p-4 text-white"
                    style={{ background: "linear-gradient(to right, #E5395E, #E9A0B2)" }}
                >
                    <FaCaretLeft
                        size={26}
                        role="button"
                        onClick={() => navigateTo('/profile')}
                    />
                    <span className="fs-5">Add product</span>
                </div>

                <div className="bg-body rounded p-4 p-md-5">
                    <form onSubmit={handleFormSubmit}>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="productName">Name</label>
                            <input
                                id="productName"
                                type="text"
                                className="form-control py-3"
                                placeholder="Product name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="productDescription">Description</label>
                            <textarea
                                id="productDescription"
                                rows={4}
                                className="form-control"
                                placeholder="Write a few lines about the product"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label" htmlFor="productPrice">Price ($)</label>
                                <input
                                    id="productPrice"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    className="form-control py-3"
                                    placeholder="0.00"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label" htmlFor="productCategory">Category</label>
                                <select
                                    id="productCategory"
                                    className="form-select py-3"
                                    value={categoryId}
                                    onChange={(e) => setCategoryId(e.target.value)}
                                >
                                    <option value="">Choose a category</option>
                                    {
                                        categories.map((category) => (
                                            <option key={category.id} value={category.id}>{category.name}</option>
                                        ))
                                    }
                                </select>
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label" htmlFor="productImage">Picture</label>
                            <input
                                id="productImage"
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="form-control"
                                onChange={handleImageChange}
                            />

                            {
                                imagePreview
                                    ? <img
                                        src={imagePreview}
                                        alt="preview"
                                        className="rounded border mt-3"
                                        style={{ width: "140px", height: "140px", objectFit: "contain" }}
                                    />
                                    : <></>
                            }
                        </div>

                        {
                            errorMsg
                                ? <div className="alert alert-warning">{errorMsg}</div>
                                : <></>
                        }

                        {
                            successMsg
                                ? <div className="alert alert-success">
                                    {successMsg} <Link to="/profile/my-products">See my products</Link>
                                </div>
                                : <></>
                        }

                        <div className="d-flex flex-column flex-sm-row gap-2">
                            <button
                                type="submit"
                                className="btn text-white px-5 py-2"
                                style={{ backgroundColor: 'var(--pink-color)', border: '0' }}
                                disabled={loading}
                            >
                                {loading ? <>Saving...</> : <>Add product</>}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline-secondary px-5 py-2"
                                onClick={() => navigateTo('/profile')}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default AddProduct
