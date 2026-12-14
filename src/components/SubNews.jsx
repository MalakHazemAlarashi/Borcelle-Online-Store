import { useTranslation } from "react-i18next"

const SubNews = () => {
    const { t } = useTranslation()

    return (
        <div className="py-4 px-3 text-center" style={{ backgroundColor: "var(--soft-color)" }}>
            <h5>{t("newsletter_title")}</h5>
            <p className="text-muted">{t("newsletter_text")}</p>
            <div className="d-flex justify-content-center gap-2">
                <input type="email" className="form-control" style={{ maxWidth: "300px" }} placeholder={t("email")} />
                <button className="btn text-white" style={{ backgroundColor: "var(--pink-color)" }}>
                    {t("subscribe")}
                </button>
            </div>
        </div>
    )
}

export default SubNews