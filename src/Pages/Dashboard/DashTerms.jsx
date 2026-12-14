import DashboardLayout from "../../Layouts/DashboardLayout"
import { termsSections } from "../TermsAndCondition"

const DashTerms = () => {
    return (
        <DashboardLayout title="Terms and Conditions">
            <div className="bg-body border rounded p-4">
                {termsSections.map((section, index) => (
                    <div key={index} className="pb-3 mb-3 border-bottom">
                        <h5 style={{ color: "var(--pink-color)" }}>{section.heading}</h5>
                        <p className="text-muted mb-0">{section.text}</p>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    )
}

export default DashTerms