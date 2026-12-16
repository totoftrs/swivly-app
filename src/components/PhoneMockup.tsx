import { useContext } from 'react'
import phoneMockup from '../assets/images/phone.svg'
import { LinksContext } from '../features/links/context/LinksContext'
import { formatUrl } from '../features/links/links.helpers'
import { PLATFORM_COLORS } from '../features/links/links.constant'
import type { Platform } from '../features/links/types/links.types'
import styles from './PhoneMockup.module.css'
import { ProfileContext } from '../features/profile/context/ProfileContext'

export const PhoneMockup = () => {
    const context = useContext(LinksContext)
    if (!context) return null
    const { links } = context

    const contextProfile = useContext(ProfileContext)
    if (!contextProfile) return null
    const { profile } = contextProfile

    return (
        <div className={styles.wrapper}>
            <img src={phoneMockup} alt="phone mockup" className={styles.mockupImage} />
            {profile.avatarUrl && <img src={profile.avatarUrl} alt='avatar' className={styles.avatar} />}
            {(profile.firstName || profile.lastName) && (
                <div className={styles.profileName}>
                    {profile.firstName} {profile.lastName}
                </div>
            )}
            {profile.email && <div className={styles.profileEmail}>{profile.email}</div>}
            <div className={styles.links}>
                {links.filter(elem => elem.platform !== "" && elem.url !== "").map(elem => (
                    <a key={elem.id} className={styles.link} href={formatUrl(elem.url)} target="_blank" rel="noreferrer" style={{ backgroundColor: PLATFORM_COLORS[elem.platform as Platform] }}>
                        {elem.platform}
                    </a>
                ))}
            </div>
        </div>
    )
}