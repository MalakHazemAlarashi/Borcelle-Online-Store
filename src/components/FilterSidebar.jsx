import { Form } from "react-bootstrap"
import FilterGroup from "./FilterGroup"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { FaStar } from "react-icons/fa"

const brandsList = ["Samsung", "Apple", "Huawei", "Pocco", "Lenovo"]

const featuresList = ["feature_metallic", "feature_plastic", "feature_ram", "feature_power", "feature_memory"]
const conditionsList = ["condition_any", "condition_refurbished", "condition_new", "condition_old"]
const ratingsList = [5, 4, 3, 2]


const renderStars = (count) => {
    const stars = []

    for (let i = 1; i <= 5; i++) {
        stars.push(
            <FaStar
                key={i}
                color={i <= count ? "#ff9017" : "#d0d0d0"}
                size={14}
                className="me-1"
            />
        )
    }

    return stars
}

const FilterSidebar = ({ filters, onFilterChange, categories }) => {
    const { t } = useTranslation()

    
    const [showAllCategories, setShowAllCategories] = useState(false)

    
    const visibleCategories = showAllCategories ? categories : categories.slice(0, 4)

    const toggleArrayValue = (key, value) => {
        const currentValues = filters[key]
        const alreadySelected = currentValues.includes(value)

        const updatedValues = alreadySelected
            ? currentValues.filter((v) => v !== value)
            : [...currentValues, value]

        onFilterChange({ ...filters, [key]: updatedValues })
    }

    return (
        <div>
            <FilterGroup title={t("filter_category")}>
                {visibleCategories.map((cat) => (
                    <div
                        key={cat.id}
                        className={filters.category?.id === cat.id ? "mb-2 fw-bold" : "mb-2 text-muted"}
                        style={filters.category?.id === cat.id ? { cursor: "pointer", color: "var(--pink-color)" } : { cursor: "pointer" }}
                        onClick={() => onFilterChange({ ...filters, category: { id: cat.id, name: cat.name } })}
                    >
                        {cat.name}
                    </div>
                ))}

                {!showAllCategories && categories.length > 4 ? (
                    <div
                        style={{ cursor: "pointer", color: "var(--pink-color)" }}
                        onClick={() => setShowAllCategories(true)}
                    >
                        {t("see_all")}
                    </div>
                ) : <></>}
            </FilterGroup>

            <FilterGroup title={t("filter_brands")}>
                {brandsList.map((brand) => (
                    <Form.Check
                        key={brand}
                        type="checkbox"
                        label={brand}
                        checked={filters.brands.includes(brand)}
                        onChange={() => toggleArrayValue("brands", brand)}
                    />
                ))}
            </FilterGroup>

            <FilterGroup title={t("filter_features")}>
                {featuresList.map((feature) => (
                    <Form.Check
                        key={feature}
                        type="checkbox"
                        label={t(feature)}
                        checked={filters.features.includes(feature)}
                        onChange={() => toggleArrayValue("features", feature)}
                    />
                ))}
            </FilterGroup>

            <FilterGroup title={t("filter_condition")}>
                {conditionsList.map((cond) => (
                    <Form.Check
                        key={cond}
                        type="radio"
                        name="condition"
                        label={t(cond)}
                        checked={filters.condition === cond}
                        onChange={() => onFilterChange({ ...filters, condition: cond })}
                    />
                ))}
            </FilterGroup>

            <FilterGroup title={t("filter_ratings")}>
                {ratingsList.map((star) => (
                    <Form.Check
                        key={star}
                        type="checkbox"
                        label={renderStars(star)}
                        checked={filters.ratings.includes(star)}
                        onChange={() => toggleArrayValue("ratings", star)}
                    />
                ))}
            </FilterGroup>

            <FilterGroup title={t("filter_price")}>
                <input
                    type="range"
                    min={0}
                    max={1200}
                    value={filters.maxPrice}
                    onChange={(e) =>
                        onFilterChange({
                            ...filters,
                            maxPrice: Number(e.target.value)
                        })
                    }
                    className="form-range"
                />

                <div className="text-muted small">
                    {t("up_to_price", { price: filters.maxPrice })}
                </div>

                <Form.Control
                    type="number"
                    min={0}
                    placeholder="Min price"
                    className="mt-2"
                    value={filters.priceFrom}
                    onChange={(e) => onFilterChange({ ...filters, priceFrom: e.target.value })}
                />
            </FilterGroup>
        </div>
    )
}

export default FilterSidebar
