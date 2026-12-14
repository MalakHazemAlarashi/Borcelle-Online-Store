import { useState, useEffect } from "react"
import { Link } from "react-router"
import { ShopService } from "../Services/Shopservice"

const YouMayLike = ({ categoryId, currentId }) => {
    const [products, setProducts] = useState([])

    
    useEffect(() => {
        const loadSuggestions = async () => {
            try {
                const data = await ShopService.GetProductsService({})

                const others = data.data
                    .filter((item) => !item.category || item.category.id !== categoryId)
                    .filter((item) => item.id !== currentId)

                
                const remaining = [...others]
                const picked = []

                while (picked.length < 5 && remaining.length > 0) {
                    const randomIndex = Math.floor(Math.random() * remaining.length)
                    picked.push(remaining[randomIndex])
                    remaining.splice(randomIndex, 1)
                }

                setProducts(picked)
            } catch {
                
                setProducts([])
            }
        }

        loadSuggestions()
    }, [categoryId, currentId])

    
    if (products.length === 0) {
        return <></>
    }

    return (
        <div className="border rounded bg-body p-3 h-100">
            <h6 className="fw-semibold mb-3">You may like</h6>

            {products.map((item) => (
                <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    className="d-flex gap-2 mb-3 text-decoration-none text-reset"
                >
                    <div style={{ width: "56px", height: "56px", flexShrink: 0 }}>
                        {item.image
                            ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} className="rounded" />
                            : <div className="bg-body-tertiary h-100 w-100 rounded"></div>}
                    </div>

                    <div>
                        <div className="small">{item.name}</div>
                        <div className="small fw-medium" style={{ color: "var(--pink-color)" }}>${item.price}</div>
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default YouMayLike
