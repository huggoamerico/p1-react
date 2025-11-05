import { useState } from 'react'
import viteLogo from '/vite.svg'
import { Post } from './components/Post'
import styles from './components/app.module.css'
import { Header } from './components/header'
import { Sidebar } from './components/Siberbar'
import './global.css'

// JSX = Javascript + XML
export function App() {
  return (
    <div>
      <Header />

      <div className={styles.wrapper}>
       <Sidebar/>

        <main>
          <Post author="Maria" content="Olá, esse é o meu primeiro post!" />
          <Post author="João" content="Fala galera, beleza?" />
        </main>
      </div>
    </div>
  )
}

export default App
