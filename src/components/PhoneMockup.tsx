import { useContext } from 'react'
import phoneMockup from '../assets/images/illustration-phone-mockup.svg'
import { LinksContext } from '../features/links/context/LinksContext'
import { formatUrl } from '../features/links/links.helpers'
import styles from './PhoneMockup.module.css'

export const PhoneMockup = () => {
    const context = useContext(LinksContext)
    if (!context) return null
    const { links } = context

    return (
        <div className={styles.wrapper}>
            <img src={phoneMockup} alt="phone mockup" />
            <div className={styles.links}>
                {links.filter(elem => elem.platform !== "" && elem.url !== "").map(elem => (
                    <a key={elem.id} className={styles.link} href={formatUrl(elem.url)} target="_blank" rel="noreferrer">
                        {elem.platform}
                    </a>
                ))}
            </div>
        </div>
    )
}