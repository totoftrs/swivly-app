import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { LinksContext } from '../../links/context/LinksContext'
import { ProfileContext } from '../../profile/context/ProfileContext'
import { formatUrl } from '../../links/links.helpers'
import { PLATFORM_COLORS } from '../../links/links.constant'
import type { Platform } from '../../links/types/links.types'
import styles from './Preview.module.css'

export const Preview = () => {
    const linksContext = useContext(LinksContext)
    const profileContext = useContext(ProfileContext)
    if (!linksContext || !profileContext) return null

    const { links } = linksContext
    const { profile } = profileContext
    const navigate = useNavigate()

    const validLinks = links.filter(l => l.platform !== '' && l.url !== '')

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href)
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <button className={styles.backButton} onClick={() => navigate('/links')}>
                    Back to Editor
                </button>
                <button className={styles.shareButton} onClick={handleShare}>
                    Share Link
                </button>
            </div>

            <div className={styles.card}>
                {profile.avatarUrl && (
                    <img src={profile.avatarUrl} alt="avatar" className={styles.avatar} />
                )}
                {(profile.firstName || profile.lastName) && (
                    <h1 className={styles.name}>{profile.firstName} {profile.lastName}</h1>
                )}
                {profile.email && (
                    <p className={styles.email}>{profile.email}</p>
                )}

                <div className={styles.links}>
                    {validLinks.length === 0 && !profile.firstName && !profile.lastName && !profile.email && !profile.avatarUrl && (
                        <p className={styles.empty}>Rien à partager aujourd'hui :)</p>
                    )}
                    {validLinks.map(link => (
                        <a
                            key={link.id}
                            href={formatUrl(link.url)}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.link}
                            style={{ backgroundColor: PLATFORM_COLORS[link.platform as Platform] }}
                        >
                            <span>{link.platform}</span>
                            <span>→</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}
