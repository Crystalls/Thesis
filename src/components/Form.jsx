import { use, useState } from "react";
import { Header } from "./Header";

export default function Form({id, title, text, onCloseClick, onAddPost}) {
    const [isSent, setIsSent] = useState(false)
    const [textPost, setTextPost] = useState("")
    const [titlePost, setTitlePost] = useState("")


    return(
    <form className="text-lg mt-3 flex flex-col gap-4 p-6 bg-slate-900 border border-slate-800 rounded-xl" 
    onSubmit={(e) => {
        e.preventDefault()
            const createPost = {
            id: Date.now(),
            author: 'Владимир Ли',
            title: titlePost,
            category: 'Инженерия',
            time: 'Прямо недавно',
            text: textPost,
            tags: ['Инжиниринг'],
            likes: 0}
        onAddPost(createPost)
        onCloseClick()
    }}>
        <input className="bg-slate-950 border border-slate-600 placeholder-slate-300 rounded mb-0.5 p-1.5 pl-2 w-full hover:border-slate-300 outline-none font-semibold" placeholder="Заголовок" value={titlePost} onChange={(e) => setTitlePost(e.target.value)}></input>
        <textarea className="bg-slate-950 border border-slate-600 placeholder-slate-300 rounded h-40 resize-none mb-0.5 p-1.5 pl-2 w-full hover:border-slate-300 outline-none" placeholder="Текст поста" value={textPost} onChange={(e) => setTextPost(e.target.value)}></textarea>
        <div className="flex items-center mt-2 justify-between">
            <button type="submit" className=" hover:text-emerald-200 cursor-pointer">Отправить</button>
            <button onClick={onCloseClick} className=" hover:text-red-400 cursor-pointer">Отмена</button>
        </div>
    </form>
    )
}