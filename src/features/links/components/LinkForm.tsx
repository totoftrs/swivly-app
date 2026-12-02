import { useContext } from "react"
import type { LinkDraft, Platform } from "../types/links.types"
import { LinksContext } from "../context/LinksContext"
import { PLATFORMS } from "../links.constant"
import dragIcon from "../../../assets/images/icon-drag-and-drop.svg"
import styles from "./LinkForm.module.css"

type LinkFormProps = LinkDraft & { index: number }

export const LinkForm = ({ id, platform, url, index }: LinkFormProps) => {
    const context = useContext(LinksContext)
    if (!context) return null
    const { dispatch } = context
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <div className={styles.headerLeft}>
                    <img src={dragIcon} alt="" />
                    Link #{index + 1}
                </div>
                <button className={styles.removeButton} onClick={() => dispatch({ type: "REMOVE_LINK", payload: id })}>Remove</button>
            </div>
            <div className={styles.fieldGroup}>
                <label className={styles.label}>Platform</label>
                <select
                    className={styles.select}
                    value={platform}
                    onChange={(e) => dispatch({ type: 'UPDATE_LINK', payload: { id, platform: e.target.value as Platform, url } })}
                >
                    <option value="" disabled>Choisir une plateforme</option>
                    {PLATFORMS.map(elem => (
                        <option key={elem} value={elem}>{elem}</option>
                    ))}
                </select>
            </div>
            <div className={styles.fieldGroup}>
                <label className={styles.label}>Link</label>
                <input
                    className={styles.input}
                    type="text"
                    value={url}
                    placeholder="e.g. https://www.github.com/johnappleseed"
                    onChange={(e) => dispatch({ type: 'UPDATE_LINK', payload: { id, platform, url: e.target.value } })}
                />
            </div>
        </div>
    )
}