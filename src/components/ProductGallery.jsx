import { useState } from "react"
import { Fancybox } from "@fancyapps/ui"
import "@fancyapps/ui/dist/fancybox/fancybox.css"

const ProductGallery = ({ images, name }) => {
    
    const [activeIndex, setActiveIndex] = useState(0)

    
    const openLightbox = () => {
        const items = images.map((src) => ({ src: src, type: "image" }))
        Fancybox.show(items, { startIndex: activeIndex })
    }

    if (images.length === 0) {
        return <div className="border rounded bg-body-tertiary" style={{ aspectRatio: "1 / 1" }}></div>
    }

    return (
        <div>
            <div className="border rounded bg-body p-2" style={{ aspectRatio: "1 / 1" }}>
                <img
                    src={images[activeIndex]}
                    alt={name}
                    onClick={openLightbox}
                    style={{ width: "100%", height: "100%", objectFit: "contain", cursor: "zoom-in" }}
                />
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
                {images.map((src, index) => (
                    <button
                        key={index}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className={index === activeIndex ? "border border-secondary rounded bg-body p-1" : "border rounded bg-body p-1"}
                        style={{ width: "60px", height: "60px" }}
                    >
                        <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </button>
                ))}
            </div>
        </div>
    )
}

export default ProductGallery
