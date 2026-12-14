import { useTranslation } from "react-i18next"
import { FiMoon, FiSun } from "react-icons/fi"
import { useTheme } from "../Contexts/ThemeContext"

const ThemeSwitcher = ({ className = "" }) => {
    const { t } = useTranslation()
    const { isDark, toggleTheme } = useTheme()

    return (
        <button
            type="button"
            className={"theme-switcher border-0 bg-transparent p-0 text-center " + className}
            onClick={toggleTheme}
        >
            
            <span key={isDark ? "sun" : "moon"} className="theme-icon d-inline-block">
                {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
            </span>
            <div style={{ fontSize: "12px" }}>{isDark ? t("theme_light") : t("theme_dark")}</div>
        </button>
    )
}

export default ThemeSwitcher
