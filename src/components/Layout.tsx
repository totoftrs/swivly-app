import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { PhoneMockup } from './PhoneMockup'
import styles from './Layout.module.css'

export const Layout = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.navbarWrapper}>
                <Navbar />
            </div>
            <div className={styles.body}>
                <div className={styles.content}>
                    <PhoneMockup />
                    <Outlet />
                </div>
            </div>
        </div>
    )
}