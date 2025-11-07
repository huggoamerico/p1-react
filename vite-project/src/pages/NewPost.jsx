import { Header } from '../components/Header.jsx'; 
import { Footer } from '../components/Footer.jsx';
import styles from './NewPost.module.css'; 
import { useState } from 'react';
import axios from 'axios';

export function NewPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
        title: title,
        body: content,
        userId: 1, 
      });

      console.log('Resposta da API:', response.data);
      setMessage(`Sucesso! Post cadastrado (ID simulado: ${response.data.id})`);
      setTitle('');
      setContent('');

    } catch (error) {
      console.error("Erro ao criar post:", error);
      setMessage('Erro ao enviar os dados. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h2>Cadastrar Novo Post</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="title">Título:</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="content">Conteúdo:</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Publicar'}
          </button>
          {message && <p className={styles.message}>{message}</p>}
        </form>
      </div>
      
      {}
      <Footer />
    </>
  );
}