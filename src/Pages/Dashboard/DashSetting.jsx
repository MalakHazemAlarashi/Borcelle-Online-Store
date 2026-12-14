import { useState, useEffect } from "react"
import DashboardLayout from "../../Layouts/DashboardLayout"
import { SettingService } from "../../Services/Shopservice"


const DashSetting = ({ settingKey, title }) => {
    const [text, setText] = useState("")
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    useEffect(() => {
        const loadText = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await SettingService.GetSettingService(settingKey)
                setText(data.data.value)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadText()
    }, [settingKey])

    return (
        <DashboardLayout title={title}>
            <div className="bg-body border rounded p-4">
                {
                    loading
                        ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                        : errorMsg
                            ? <p className="text-center py-5" style={{ color: "var(--pink-color)" }}>{errorMsg}</p>
                            : text
                                ? <p className="mb-0" style={{ whiteSpace: "pre-line" }}>{text}</p>
                                : <p className="text-muted text-center py-5 mb-0">Nothing to show yet.</p>
                }
            </div>
        </DashboardLayout>
    )
}

export default DashSetting
