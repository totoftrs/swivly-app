import { useContext, useState } from "react"
import { LinksContext } from "../context/LinksContext"
import styles from "./Links.module.css"
import { LinkForm } from "../components/LinkForm"
import { validateLinks } from "../links.helpers"

export const Links = () => {

    const [hasSubmitted, setHasSubmitted] = useState(false)
    const context = useContext(LinksContext)
    if (!context) return null
    const { links, dispatch } = context

    const isValid = validateLinks(links)

    return (
        <div className={styles.wrapper}>
            <div className={styles.content}>
                <h1 className={styles.title}>Customize your links</h1>
                <p className={styles.subtitle}>Add/edit/remove links below and then share all your profiles with the world!</p>
                <button className={styles.addButton} onClick={() => dispatch({ type: 'ADD_LINK', payload: { id: Date.now(), platform: '', url: '' } })}>+ Add new link</button>
                {!isValid && hasSubmitted && <div className="error-validation">Tous les champs doivent être completer</div>}
                {links.map((link, index) => <LinkForm key={link.id} {...link} index={index} />)}
            </div>
            <div className={styles.footer}>
                <button className={styles.saveButton} onClick={() => {
                    setHasSubmitted(true)
                    if (!validateLinks(links)) return
                    localStorage.setItem('links', JSON.stringify(links))
                }}>Save</button>
            </div>
        </div>
    )
}