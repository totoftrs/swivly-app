import { useState } from "react"

export const useToast = () => {
    const [visible, setVisible] = useState(false)

    const showToast = () => {
        setVisible(true)
        setTimeout(() => setVisible(false), 3000)
    }

    return { visible, showToast }
}