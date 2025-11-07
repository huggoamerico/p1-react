import styles from './Header.module.css';
import { Link } from 'react-router-dom';

export function Header(){
    return(
        <header className={styles.header}>
            <strong className={styles.logo}>NextStep</strong>
            <nav className={styles.nav}>
                <Link to="/" className={styles.navLink}>Feed</Link>
                <Link to="/cadastro" className={styles.navLink}>Cadastrar Post</Link>
            </nav>
        </header>
    );
}