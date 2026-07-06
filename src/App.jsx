import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime';
import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import PostCard from './components/PostCard'
import Form from './components/Form';
import LeftBar from './components/LeftBar';
import RightBar from './components/RightBar';
import SortsTab from './components/SortsTab';


dayjs.extend(relativeTime)
const date = dayjs().add(2, 'hours')
const relativeDate = date.fromNow()
const defaultPosts = [{ id: 1, title: 'Как я чинил RAID 6', author: 'admin', category: 'Hardware', text: 'История о том, как у меня отвалилось 7 дисков...', time: relativeDate, likes: 0},
  { id: 2, title: 'Почему React лучше', author: 'dev_guy', category: 'Frontend', text: 'Разбираем, почему компоненты это удобно...', time: relativeDate, likes: 0 }]

export default function App() {
  const [openForm, setOpenForm] = useState(false)
  const [posts, setPosts] = useState(() => {
    try {
      const SavedPosts = localStorage.getItem(`thesis_post`)
      if (SavedPosts === null || SavedPosts === 'undefined') {
        return defaultPosts
      }
      const ParsedPosts = JSON.parse(SavedPosts)
      if (!Array.isArray(ParsedPosts)) {
        return defaultPosts
      }
      return ParsedPosts
    }
    catch {
      return defaultPosts
    }
  }) 
    useEffect(() => {
    JSON.stringify(localStorage.setItem('thesis_post', JSON.stringify(posts)))
  }, [posts])

  function handleAddPost(newPost) {
    setPosts( [newPost, ...posts] )

  }

  function handleLikes(id) {
    setPosts(posts.map(post => 
        post.id === id ? {...post, likes: post.likes + 1} : post)
      )
  }
  function handleDislikes(id) {
    setPosts(posts.map(post => 
        post.id === id ? {...post, likes: post.likes - 1} : post)
      )
  }

  return (
    <div className='min-h-screen text-slate-10'>
      <Header onWriteClick = {() => setOpenForm(true)} />
        <div className='max-w-7xl mx-auto px-4 lg:px-8 py-8 sm:px-6 overflow-hidden'>
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-4'>
          <LeftBar />
          <main className='lg:col-span-2 p-3 space-y-4'>
            <SortsTab />
            {openForm && <Form onCloseClick = {() => setOpenForm(false)} onAddPost = {handleAddPost} />}
            {posts.map(post => <PostCard 
            key = {post.id}
            {...post}
            onLike = {() => {handleLikes(post.id)}}
            onDislike = {() => {handleDislikes(post.id)}}
            />)}
          </main>
          <RightBar />
        </div>
      </div>
    </div>
  )
}

