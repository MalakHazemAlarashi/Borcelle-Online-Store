import { useTranslation } from "react-i18next"
import { FiGlobe } from "react-icons/fi"

const LanguageSwitcher = ({ className = "" }) => {
    const { i18n } = useTranslation()

    
    const isArabic = i18n.resolvedLanguage === "ar"

    const handleClick = () => {
        i18n.changeLanguage(isArabic ? "en" : "ar")
    }

    return (
        <button
            type="button"
            className={"border-0 bg-transparent p-0 text-center " + className}
            onClick={handleClick}
        >
            <FiGlobe size={20} />
            <div style={{ fontSize: "12px" }}>{isArabic ? "English" : "العربية"}</div>
        </button>
    )
}

export default LanguageSwitcher
