import { useState, useEffect } from "react"
import MainLayout from "../Layouts/MainHomeLayout"
import Hero from "../components/Hero"
import DealsAndOffers from "../components/DealsAndOffers"
import CategoryPromo from "../components/CategoryPromo"
import SupplierCTA from "../components/SupplierCTA"
import RecommendedItems from "../components/RecommendedItems"
import ExtraServices from "../components/ExtraServices"
import SuppliersByRegion from "../components/SuppliersByRegion"
import { ShopService } from "../Services/Shopservice"
import img2 from "../assets/image 98.png"
import img1 from "../assets/image 92.png"


const PRODUCTS_NEEDED = 36

const HomePage = () => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                
                const firstPage = await ShopService.GetProductsService({ page: 1 })
                let allProducts = firstPage.data
                const lastPage = firstPage.meta ? firstPage.meta.last_page : 1

                
                let nextPage = 2
                while (allProducts.length < PRODUCTS_NEEDED && nextPage <= lastPage) {
                    const data = await ShopService.GetProductsService({ page: nextPage })
                    allProducts = [...allProducts, ...data.data]
                    nextPage++
                }

                setProducts(allProducts)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    
    
    const pickProducts = (start, count) => {
        if (products.length === 0) {
            return []
        }

        const part = []
        for (let i = 0; i < count; i++) {
            part.push(products[(start + i) % products.length])
        }
        return part
    }

    const statusMessage = loading
        ? <p className="text-center my-5">Loading...</p>
        : errorMsg
            ? <p className="text-center text-danger my-5">{errorMsg}</p>
            : null

    const topSections = statusMessage
        ? statusMessage
        : <>
            <DealsAndOffers products={pickProducts(0, 10)} />
            <CategoryPromo title="Home and outdoor" bgImage={img1} items={pickProducts(10, 8)} />
            <CategoryPromo title="Consumer electronics and gadgets" bgImage={img2} items={pickProducts(18, 8)} />
        </>

    
    const recommendedSection = statusMessage
        ? <></>
        : <RecommendedItems products={pickProducts(26, 10)} />

    return (
        <MainLayout>
            <Hero />
            {topSections}
            <SupplierCTA />
            {recommendedSection}
            <ExtraServices />
            <SuppliersByRegion />
        </MainLayout>
    )
}

export default HomePage
