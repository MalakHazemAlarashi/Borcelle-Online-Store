import { useState } from "react"
import { FiChevronUp, FiChevronDown } from "react-icons/fi"

const FilterGroup = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(true)

    return (
        <div className="mb-4">
            <div
                className="d-flex justify-content-between align-items-center mb-2"
                style={{ cursor: "pointer" }}
                onClick={() => setIsOpen(!isOpen)}
            >
                <h6 className="fw-bold mb-0">{title}</h6>
                
                {isOpen ? <FiChevronUp /> : <FiChevronDown />}

            </div>

            {isOpen ? children : <></>}

        </div>
    )
}

export default FilterGroup