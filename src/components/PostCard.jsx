import { useState, useEffect } from "react"
import dayjs from "dayjs"
import relativeTime from 'dayjs/plugin/relativeTime';


const nowTime = dayjs().locale('ru').format('DD.MM.HH:mm')

export default function PostCard({id, onLike, onDislike, title, author, category, text, tags, comment, bookmark, likes}) {

    const getColor = (num) => {
        if (num < 0) return 'red'
        if (num > 0) return 'green'
        return 'white'
    }

    return (
        <article className="bg-slate-900 p-4 border border-slate-800 rounded-xl hover:border-slate-500 transition-all shadow-lg">
            <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="gap-2 flex items-center">
                    <div className="rounded-full bg-indigo-400 h-6 w-6"></div>
                        <span className="text-slate-300 text-sm font-bold hover:text-slate-400 transition-colors cursor-pointer">{author}</span>
                        <span className="text-sm">в</span>
                        <span className="text-sm font-semibold text-indigo-500 hover:underline cursor-pointer">{category}</span>
                    </div>
                    <span className="text-md">&nbsp;&nbsp;{nowTime}</span>
                    
            </div>
            <div className="text-2xl mt-4 text-slate-100 hover:text-indigo-400 font-semibold cursor-pointer">{title}</div>
            <p className="text-md line-clamp-3 leading-relaxed mt-3 text-slate-400">{text}</p>
            <div className="flex flex-wrap gap-2 mt-4">
                <span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-50 hover:text-indigo-400 cursor-pointer">{tags}</span>
                <span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-50 hover:text-indigo-400 cursor-pointer">{tags}</span>  
                <span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-50 hover:text-indigo-400 cursor-pointer">{tags}</span>  
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-800/60 pt-4">
                <div className="flex gap-3 items-center rounded-lg bg-slate-950 p-1">
                    <button onClick={() => {onLike(id)}} className="px-2 py-1 text-xs text-slate-500 hover:text-emerald-500 transition-colors">▲</button>
                    <span style={{color: getColor(likes)}} className="text-xs font-bold text-emerald-500">{likes}</span>
                    <button onClick={() => [onDislike(id)]} className="px-2 py-1 text-xs text-slate-500 hover:text-red-500 transition-colors">▼</button>
                </div>
                    <button className="flex items-center gap-2 text-xs py-3 border-slate-100 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
                        <span>💬</span>
                        <span className="text-xs font-semibold">42 комментария {comment}</span>
                    </button>
                <button className="px-2 py-1 hover:cursor-pointer">🔖</button>
            </div>
        </article>
    )
}