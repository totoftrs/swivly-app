import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { PhoneMockup } from './PhoneMockup'
import { LinksProvider } from '../features/links/context/LinksContext'
import styles from './Layout.module.css'

export const Layout = () => {
    return (
        <LinksProvider>
            <div className={styles.wrapper}>
                <Navbar />
                <div className={styles.content}>
                    <PhoneMockup />
                    <Outlet />
                </div>
            </div>
        </LinksProvider>
    )
}