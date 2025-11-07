import styles from './Footer.module.css';

export function Footer() {
    return (
        <footer className={styles.footer}>
            <p>
                &copy; {new Date().getFullYear()} NextStep | Desenvolvido com React & Vite.
            </p>
            <p>
                Hugo Soares Americo <a href="#">git:huggoamerico</a> | 
                <a href="#"> Termos de Uso</a>
            </p>
        </footer>
    );
}