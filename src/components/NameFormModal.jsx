import { useState } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import { useTranslation } from "react-i18next"








const NameFormModal = ({ title, mode, currentName, note, selectOptions, selectLabel, selectError, onSave, onClose }) => {
    const { t } = useTranslation()

    const [enName, setEnName] = useState("")
    const [arName, setArName] = useState("")
    const [selected, setSelected] = useState("")
    const [saving, setSaving] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)

    const handleSave = async () => {
        const en = enName.trim()
        const ar = arName.trim()

        
        if (mode === "add" && (en === "" || ar === "")) {
            setErrorMsg(t("dash_both_names_needed"))
            return
        }

        if (mode === "add" && selectOptions && selected === "") {
            setErrorMsg(selectError)
            return
        }

        if (mode === "edit" && en === "" && ar === "") {
            setErrorMsg(t("dash_one_name_needed"))
            return
        }

        setSaving(true)
        setErrorMsg(null)

        try {
            await onSave({ en: en, ar: ar, selected: selected })
        } catch (err) {
            setErrorMsg(err.message)
            setSaving(false)
        }
    }

    return (
        <Modal show={true} onHide={onClose} centered>
            <Modal.Header>
                <Modal.Title>{title}</Modal.Title>
                
                <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={onClose}></button>
            </Modal.Header>
            <Modal.Body>
                {
                    mode === "edit"
                        ? <>
                            <p className="text-muted mb-1">{t("dash_current_name", { name: currentName || "-" })}</p>
                            {note ? <p className="text-muted small">{note}</p> : <></>}
                        </>
                        : <></>
                }

                {
                    mode === "add" && selectOptions
                        ? <Form.Group className="mb-3">
                            <Form.Label>{selectLabel}</Form.Label>
                            <Form.Select value={selected} onChange={(e) => setSelected(e.target.value)}>
                                <option value="">-</option>
                                {
                                    selectOptions.map((option) => (
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    ))
                                }
                            </Form.Select>
                        </Form.Group>
                        : <></>
                }

                <Form.Group className="mb-3">
                    <Form.Label>{t("dash_english_name")}</Form.Label>
                    <Form.Control
                        type="text"
                        value={enName}
                        onChange={(e) => setEnName(e.target.value)}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>{t("dash_arabic_name")}</Form.Label>
                    <Form.Control
                        type="text"
                        value={arName}
                        onChange={(e) => setArName(e.target.value)}
                    />
                </Form.Group>

                {
                    mode === "edit"
                        ? <p className="text-muted small mt-2 mb-0">{t("dash_leave_empty")}</p>
                        : <></>
                }

                {
                    errorMsg
                        ? <p className="text-danger small mt-2 mb-0">{errorMsg}</p>
                        : <></>
                }
            </Modal.Body>
            <Modal.Footer>
                <Button variant="soft" onClick={onClose}>{t("dash_cancel")}</Button>
                <Button
                    className="text-white"
                    style={{ backgroundColor: "var(--pink-color)", borderColor: "var(--pink-color)" }}
                    disabled={saving}
                    onClick={handleSave}
                >
                    {saving ? t("dash_saving") : t("dash_save")}
                </Button>
            </Modal.Footer>
        </Modal>
    )
}

export default NameFormModal
