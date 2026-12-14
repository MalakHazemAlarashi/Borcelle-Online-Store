import { useState } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import { useTranslation } from "react-i18next"


const isValidId = (text) => text.trim() !== "" && Number.isInteger(Number(text)) && Number(text) > 0



const CreateOrderModal = ({ onSave, onClose }) => {
    const { t } = useTranslation()

    const [customerId, setCustomerId] = useState("")
    const [addressId, setAddressId] = useState("")
    const [saving, setSaving] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)

    const handleCreate = async () => {
        if (!isValidId(customerId) || !isValidId(addressId)) {
            setErrorMsg(t("dash_order_ids_needed"))
            return
        }

        setSaving(true)
        setErrorMsg(null)

        try {
            await onSave(Number(customerId), Number(addressId))
        } catch {
            
            setErrorMsg(t("dash_order_create_failed"))
            setSaving(false)
        }
    }

    return (
        <Modal show={true} onHide={onClose} centered>
            <Modal.Header>
                <Modal.Title>{t("dash_add_order")}</Modal.Title>
                
                <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={onClose}></button>
            </Modal.Header>
            <Modal.Body>
                <p className="text-muted">{t("dash_create_order_help")}</p>

                <Form.Group className="mb-3">
                    <Form.Label>{t("dash_customer_id")}</Form.Label>
                    <Form.Control
                        type="number"
                        min="1"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>{t("dash_address_id")}</Form.Label>
                    <Form.Control
                        type="number"
                        min="1"
                        value={addressId}
                        onChange={(e) => setAddressId(e.target.value)}
                    />
                </Form.Group>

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
                    onClick={handleCreate}
                >
                    {saving ? t("dash_creating") : t("dash_create")}
                </Button>
            </Modal.Footer>
        </Modal>
    )
}

export default CreateOrderModal
