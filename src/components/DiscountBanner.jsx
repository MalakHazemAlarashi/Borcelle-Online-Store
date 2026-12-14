import { Container } from "react-bootstrap"
import { useTranslation } from "react-i18next"


const DiscountBanner = () => {
    const { t } = useTranslation()

    return (
        <Container>
            <div
                className="d-flex flex-wrap align-items-center justify-content-between gap-3 rounded p-4 mt-4 text-white"
                style={{ backgroundColor: "var(--pink-color)" }}
            >
                <div>
                    <h4 className="fw-bold mb-1">{t("discount_title")}</h4>
                    <div>{t("discount_text")}</div>
                </div>

                <button className="btn btn-warning fw-medium px-4">
                    {t("shop_now")}
                </button>
            </div>
        </Container>
    )
}

export default DiscountBanner
