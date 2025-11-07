import styles from './Post.module.css';


export function Post({ author, role, content, publishedAt, avatarUrl }){
    const publishedDate = publishedAt ? publishedAt.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'Data Indefinida';

    return (
    <article className={styles.post}>
      <header>
        <div className={styles.author}>
          <img className={styles.avatar} src={avatarUrl || "https://github.com/huggoamerico.png"} />
          <div className={styles.authorInfo}>
            <strong>{author}</strong>
            <span>{role || "Indefinido"}</span>
          </div>
        </div>

        <time title={"Data de publicação"} dateTime={publishedAt?.toISOString() || ""}>{publishedAt ? `Publicado em ${publishedDate}` : ''}</time>
      </header>

      <div className={styles.content}>
        <p>{content || "Conteúdo não fornecido."}</p>
        <p>
          <a href="#">#projeto</a>{' '}
          <a href="#">#react</a>
        </p>
      </div>
    </article>     
    );    
}