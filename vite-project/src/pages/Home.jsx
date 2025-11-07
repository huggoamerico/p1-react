import { Header } from '../components/Header.jsx'; 
import { Sidebar } from '../components/Sidebar.jsx';
import { Post } from '../components/Post.jsx';
import { Footer } from '../components/Footer.jsx';
import styles from './Home.module.css'; 
import { useEffect, useState } from 'react';
import axios from 'axios';

const MOCK_AVATAR = "https://github.com/huggoamerico.png"; 

export function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts?_limit=3') 
      .then(response => {
        const fetchedPosts = response.data.map(item => ({
          id: item.id,
          author: `Usuário API ${item.id}`,
          role: 'API Fetcher',
          content: item.body,
          avatarUrl: `https://i.pravatar.cc/150?img=${item.id}`,
          publishedAt: new Date(),
        }));
        setPosts(fetchedPosts);
      })
      .catch(error => {
        console.error("Erro ao buscar posts:", error);
        setPosts([{ id: 0, author: "Erro", role: "API", content: "Não foi possível carregar os posts da API.", avatarUrl: MOCK_AVATAR, publishedAt: new Date() }]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Header />
      <div className={styles.wrapper}>
        <Sidebar/> 

        <main>
          <h2>Feed de Publicações</h2>
          {loading ? (
            <p style={{color: 'white'}}>Carregando posts...</p>
          ) : (
            posts.map(post => (
              <Post
                key={post.id}
                author={post.author}
                role={post.role}
                content={post.content}
                publishedAt={post.publishedAt}
                avatarUrl={post.avatarUrl}
              />
            ))
          )}
        </main>
      </div>
      
      <Footer /> 
    </>
  );
}