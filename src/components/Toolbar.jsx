import { Dropdown, Form } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import { FiGrid, FiList } from "react-icons/fi"

const Toolbar = ({ itemCount, categoryName, filters, onFilterChange, sortOrder, onSortChange, viewMode, onViewModeChange }) => {
    const { t } = useTranslation()

    return (
        <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
                <span className="fw-bold">{t("items_count", { number: itemCount })}</span> {t("in")} <span className="fw-bold">{categoryName}</span>
            </div>

            <div className="d-flex align-items-center gap-3">
                <Form.Check
                    type="checkbox"
                    label={t("verified_only")}
                    checked={filters.verifiedOnly}
                    onChange={() => onFilterChange({ ...filters, verifiedOnly: !filters.verifiedOnly })}
                />

                <Dropdown>
                    <Dropdown.Toggle variant="outline-secondary" size="sm">
                        {t(sortOrder)}
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                        <Dropdown.Item onClick={() => onSortChange("sort_featured")}>{t("sort_featured")}</Dropdown.Item>
                        <Dropdown.Item onClick={() => onSortChange("sort_price_low")}>{t("sort_price_low")}</Dropdown.Item>
                        <Dropdown.Item onClick={() => onSortChange("sort_price_high")}>{t("sort_price_high")}</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>

                <button
                    className={viewMode === "grid" ? "btn btn-danger btn-sm" : "btn btn-outline-secondary btn-sm"}
                    onClick={() => onViewModeChange("grid")}
                >
                    <FiGrid />
                </button>
                <button
                    className={viewMode === "list" ? "btn btn-danger btn-sm" : "btn btn-outline-secondary btn-sm"}
                    onClick={() => onViewModeChange("list")}
                >
                    <FiList />
                </button>
            </div>
        </div>
    )
}

export default Toolbar