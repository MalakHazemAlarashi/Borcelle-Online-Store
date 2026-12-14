import { FiMapPin, FiShield, FiGlobe } from "react-icons/fi"

const supplier = {
    name: "Guanjoi Trading LLC",
    location: "Germany, Berlin",
}

const SupplierCard = () => {
    return (
        <div className="border rounded p-3">
            <div className="d-flex align-items-center gap-3 pb-3 border-bottom">
                <div
                    className="rounded d-flex align-items-center justify-content-center fw-bold fs-4"
                    style={{ width: "48px", height: "48px", flexShrink: 0, backgroundColor: "#c9f2ef", color: "#f5a9b8" }}
                >
                    R
                </div>

                <div>
                    <div className="text-muted small">Supplier</div>
                    <div className="fw-medium">{supplier.name}</div>
                </div>
            </div>

            <div className="d-flex flex-column gap-2 py-3 text-muted">
                <div className="d-flex align-items-center gap-2"><FiMapPin /> {supplier.location}</div>
                <div className="d-flex align-items-center gap-2"><FiShield /> Verified Seller</div>
                <div className="d-flex align-items-center gap-2"><FiGlobe /> Worldwide shipping</div>
            </div>

            <button
                className="btn w-100 text-white mb-2"
                style={{ backgroundColor: "var(--pink-color)" }}
            >
                Send inquiry
            </button>

            <button
                className="btn w-100 bg-body border"
                style={{ color: "var(--pink-color)" }}
            >
                Seller's profile
            </button>
        </div>
    )
}

export default SupplierCard