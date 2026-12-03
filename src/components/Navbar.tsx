import { NavLink } from 'react-router-dom'
import linksIcon from '../assets/images/icon-links-header.svg'
import profileIcon from '../assets/images/icon-profile-details-header.svg'
import styles from './Navbar.module.css'

export const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>Swivly</div>
            <div className={styles.links}>
                <NavLink to="/links" className={({ isActive }) => isActive ? styles.active : ''}>
                    <img src={linksIcon} alt="Links" />
                    <span className={styles.linkLabel}>Links</span>
                </NavLink>
                <NavLink to="/profile-details" className={({ isActive }) => isActive ? styles.active : ''}>
                    <img src={profileIcon} alt="Profile Details" />
                    <span className={styles.linkLabel}>Profile Details</span>
                </NavLink>
            </div>
            <NavLink to="/preview" className={styles.previewButton}>
                Preview
            </NavLink>
        </nav>
    )
}