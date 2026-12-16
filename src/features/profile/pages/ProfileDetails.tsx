import styles from './ProfileDetails.module.css'
import toastStyles from '../../../hooks/Toast.module.css'
import uploadIcon from '../../../assets/images/icon-upload-image.svg'
import { useContext } from 'react'
import { ProfileContext } from '../context/ProfileContext'
import { useToast } from '../../../hooks/useToast'

export const ProfileDetails = () => {
    const {visible, showToast} = useToast()
    const context = useContext(ProfileContext)
    if (!context) return null
    const { profile, dispatch } = context

    return (
        <div className={styles.wrapper}>
            <div className={styles.content}>
                <h1 className={styles.title}>Profile Details</h1>
                <p className={styles.subtitle}>Add your details to create a personal touch to your profile.</p>

                <div className={styles.pictureSection}>
                    <span className={styles.pictureLabel}>Profile picture</span>
                    <div className={styles.pictureUpload}>
                        <input type="file" accept="image/png, image/jpeg" onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (!file) return
                            const reader = new FileReader()
                            reader.onload = () => dispatch({ type: 'UPDATE_PROFILE', payload: { avatarUrl: reader.result as string } })
                            reader.readAsDataURL(file)
                        }} />
                        {
                            profile.avatarUrl ? (
                                <img src={profile.avatarUrl} alt=""  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div>
                                    <img src={uploadIcon} alt="" />
                                    <span className={styles.pictureUploadText}>+ Upload Image</span>
                                </div>
                            )
                        }

                    </div>
                    <p className={styles.pictureHint}>Image must be below 1024x1024px. Use PNG or JPG format.</p>
                </div>

                <div className={styles.fieldRow}>
                    <label className={styles.fieldLabel} htmlFor="firstname">First name*</label>
                    <input className={styles.fieldInput} id="firstname" type="text" placeholder="e.g. John" value={profile.firstName ?? ''} onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', payload: { firstName: e.target.value } })} />
                </div>
                <div className={styles.fieldRow}>
                    <label className={styles.fieldLabel} htmlFor="lastname">Last name*</label>
                    <input className={styles.fieldInput} id="lastname" type="text" placeholder="e.g. Appleseed" value={profile.lastName ?? ''} onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', payload: { lastName: e.target.value } })} />
                </div>
                <div className={styles.fieldRow}>
                    <label className={styles.fieldLabel} htmlFor="email">Email</label>
                    <input className={styles.fieldInput} id="email" type="email" placeholder="e.g. email@example.com" value={profile.email ?? ''} onChange={(e) => dispatch({ type: 'UPDATE_PROFILE', payload: { email: e.target.value } })} />
                </div>
            </div>

            <div className={styles.footer}>
                <button className={styles.saveButton} onClick={() => {
                    localStorage.setItem('profile', JSON.stringify(profile))
                    showToast()
                }}>Save</button>
                {visible && <div className={toastStyles.toast}>Profil sauvegardé</div>}
            </div>
        </div>
    )
}
