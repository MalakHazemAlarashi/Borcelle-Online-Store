import { useTranslation } from "react-i18next"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"

const Pagination = ({ currentPage, lastPage, onPageChange }) => {
    const { i18n } = useTranslation()
    const isArabic = i18n.resolvedLanguage === "ar"

    
    const PreviousIcon = isArabic ? FiChevronRight : FiChevronLeft
    const NextIcon = isArabic ? FiChevronLeft : FiChevronRight

    const pageNumbers = []
    for (let i = 1; i <= lastPage; i++) {
        pageNumbers.push(i)
    }

    return (
        <div className="d-flex justify-content-end align-items-center mt-4">
            <div className="d-flex align-items-center justify-content-end flex-wrap gap-2">
                <button
                    className="btn btn-outline-secondary btn-sm"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                >
                    <PreviousIcon />
                </button>

                {pageNumbers.map((num) => (
                    <button
                        key={num}
                        className={num === currentPage ? "btn btn-danger btn-sm" : "btn btn-outline-secondary btn-sm"}
                        onClick={() => onPageChange(num)}
                    >
                        {num}
                    </button>
                ))}

                <button
                    className="btn btn-outline-secondary btn-sm"
                    disabled={currentPage === lastPage}
                    onClick={() => onPageChange(currentPage + 1)}
                >
                    <NextIcon />
                </button>
            </div>
        </div>
    )
}

export default Pagination
