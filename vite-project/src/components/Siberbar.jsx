import styles from'./Sidebar.module.css';


export function Sidebar(){
    return(
        <aside className={styles.sidebar}>
            <img className={styles.cover}
            src="https://images.unsplash.com/photo-1611223726890-af5181f7769d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=50&w=400" />


            <div className={styles.profile}>
                <img className={styles.avatar}
                src="https://github.com/huggoamerico.png"  />

                <strong>Hugo Americo</strong>
                <span>Desenvolvedor Front-End</span>

            </div>


            <footer>
                <a href="#">
                   
                    Editar perfil</a>
            </footer>

        </aside>
    )
}