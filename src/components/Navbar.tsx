import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

export const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>devlinks</div>
            <div className={styles.links}>
                <NavLink to="/links" className={({ isActive }) => isActive ? styles.active : ''}>
                    Links
                </NavLink>
                <NavLink to="/profile-details" className={({ isActive }) => isActive ? styles.active : ''}>
                    Profile Details
                </NavLink>
            </div>
            <NavLink to="/preview" className={styles.previewButton}>
                Preview
            </NavLink>
        </nav>
    )
}