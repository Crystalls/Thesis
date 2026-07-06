import logo from '/favicon.svg'
import Form from './Form'
import { useState } from 'react'

export function Header({onWriteClick}) {

  return (
    <header className='border-b border-slate-800 bg-slate-900/50'>
      <div className='px-4 lg:px-8 py-8 sm:px-6 flex justify-between items-center mx-auto max-w-7xl h-20'>
        <div className='flex items-center justify-between gap-10'>
          <h1 className='text-2xl font-black text-indigo-500 tracking-wider'>ТЕЗИС</h1>
          <div className='hidden md:block'>
            <input type='text' placeholder='Поиск статей, авторов, тегов' className='rounded-xl bg-slate-800 text-slate-00 px-2 py-2 w-96 md:w-72 outline-none focus:ring focus:ring-indigo-500 transition-all'></input>
          </div>
        </div>
        <div className='flex items-center justify-between gap-10'>
          <button onClick={onWriteClick} className='bg-indigo-600 px-4 py-2 rounded-lg text-lg font-semibold hover:bg-indigo-500 transition cursor-pointer'>+ Написать пост</button>
          <span className='w-10 h-10 rounded-full bg-linear-150 from-violet-400 to-amber-600 hover:cursor-pointer ring-0 hover:ring-2 hover:ring-amber-300 transition-shadow'></span>
        </div>
      </div>
    </header>
  )
}