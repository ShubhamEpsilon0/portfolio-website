'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './NavBar.module.css';

const NavBar = () => {
    const pathname = usePathname();

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Projects', path: '/projects' },
        { label: 'About', path: '/about' },
        { label: 'Resume', path: '/resume' },
        { label: 'Contact', path: '/contact' }
    ];

    return (
        <nav className={styles.navContainer}>
            <div className={styles.navContent}>
                <Link href="/" className={styles.navLogo}>
                    <span className={styles.logoName}>Shubham Nigam</span>
                </Link>
                
                <ul className={styles.navItems}>
                    {navItems.map((item) => {
                        const isActive = pathname === item.path || (item.path !== '/' && pathname?.startsWith(item.path));
                        return (
                            <li key={item.path}>
                                <Link 
                                    href={item.path}
                                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
};

export default NavBar;