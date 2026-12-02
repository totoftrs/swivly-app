import styles from './ProfileDetails.module.css'
import uploadIcon from '../../../assets/images/icon-upload-image.svg'

export const ProfileDetails = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.content}>
                <h1 className={styles.title}>Profile Details</h1>
                <p className={styles.subtitle}>Add your details to create a personal touch to your profile.</p>

                <div className={styles.pictureSection}>
                    <span className={styles.pictureLabel}>Profile picture</span>
                    <div className={styles.pictureUpload}>
                        <input type="file" accept="image/png, image/jpeg" />
                        <img src={uploadIcon} alt="" />
                        <span className={styles.pictureUploadText}>+ Upload Image</span>
                    </div>
                    <p className={styles.pictureHint}>Image must be below 1024x1024px. Use PNG or JPG format.</p>
                </div>

                <div className={styles.fieldRow}>
                    <label className={styles.fieldLabel} htmlFor="firstname">First name*</label>
                    <input className={styles.fieldInput} id="firstname" type="text" placeholder="e.g. John" />
                </div>
                <div className={styles.fieldRow}>
                    <label className={styles.fieldLabel} htmlFor="lastname">Last name*</label>
                    <input className={styles.fieldInput} id="lastname" type="text" placeholder="e.g. Appleseed" />
                </div>
                <div className={styles.fieldRow}>
                    <label className={styles.fieldLabel} htmlFor="email">Email</label>
                    <input className={styles.fieldInput} id="email" type="email" placeholder="e.g. email@example.com" />
                </div>
            </div>

            <div className={styles.footer}>
                <button className={styles.saveButton}>Save</button>
            </div>
        </div>
    )
}
