import { useState } from "react"



const tabs = [
    { key: "description", label: "Description" },
    { key: "reviews", label: "Reviews" },
    { key: "shipping", label: "Shipping" },
    { key: "seller", label: "About seller" },
]

const ProductTabs = ({ description }) => {
    const [activeTab, setActiveTab] = useState("description")

    return (
        <div className="border rounded bg-body py-4 h-100">
                        <div className="border-bottom px-3 px-md-4 d-flex flex-wrap">
                {tabs.map((tab) => (
                    <span
                        key={tab.key}
                        role="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={
                            "d-inline-block py-3 me-4 fw-medium " +
                            (activeTab === tab.key ? "" : "text-muted")
                        }
                        style={activeTab === tab.key ? { marginBottom: "-1px", color: "var(--pink-color)", borderBottom: "2px solid var(--pink-color)" } : { marginBottom: "-1px" }}
                    >
                        {tab.label}
                    </span>
                ))}
            </div>

            <div className="p-3 p-md-4">
                {activeTab === "description" ? <p className="mb-0">{description}</p> : <></>}

                {activeTab === "reviews" ? (
                    <div>
                        <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
                            <span className="fw-medium">Sara A.</span>
                            <span className="text-warning">★★★★★</span>
                        </div>
                        <p className="text-muted">Great quality, arrived faster than expected.</p>

                        <div className="d-flex justify-content-between border-bottom pb-2 mb-2 mt-3">
                            <span className="fw-medium">Omar K.</span>
                            <span className="text-warning">★★★★☆</span>
                        </div>
                        <p className="text-muted mb-0">Matches the description, would buy again.</p>
                    </div>
                ) : <></>}

                {activeTab === "shipping" ? (
                    <div>
                        <p>Standard shipping: 5–7 business days.</p>
                        <p>Express shipping: 2–3 business days.</p>
                        <p className="mb-0">Orders ship worldwide from the supplier's location.</p>
                    </div>
                ) : <></>}

                {activeTab === "seller" ? (
                    <div>
                        <p>This seller has been active on Borcelle since 2021, offering quality products with fast, reliable shipping.</p>
                        <p className="mb-0">All items are covered by our standard buyer protection policy.</p>
                    </div>
                ) : <></>}
            </div>
        </div>
    )
}

export default ProductTabs
