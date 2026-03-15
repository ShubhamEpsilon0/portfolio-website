'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './NavBar.module.css';

const NavBar = () => {
    const pathname = usePathname();

    const navItems = [
        { label: 'Home', path: '/#home' },
        { label: 'About', path: '/#about' },
        { label: 'Experience', path: '/#experience' },
        { label: 'Projects', path: '/#projects' },
        { label: 'Resume', path: '/resume' },
    ];

    return (
        <nav className={styles.navContainer}>
            <div className={styles.navContent}>
                <Link href="/" className={styles.navLogo} onClick={() => window.scrollTo(0, 0)}>
                    <span className={styles.logoName}>Shubham Nigam</span>
                </Link>
                
                <ul className={styles.navItems}>
                    {navItems.map((item) => {
                        return (
                            <li key={item.path}>
                                <Link 
                                    href={item.path}
                                    className={styles.navLink}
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