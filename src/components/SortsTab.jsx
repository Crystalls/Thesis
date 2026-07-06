

export default function SortsTab() {

    return (
    <div className="flex gap-3 border-b border-slate-600 pb-2">
        <button className="font-bold text-sm text-slate-400 pb-2 hover:text-slate-200 cursor-pointer">Популярное</button>
        <button className="font-bold text-sm text-slate-400 pb-2 hover:text-slate-200 cursor-pointer">Свежее</button>
        <button className="font-bold text-sm text-slate-400 pb-2 hover:text-slate-200 cursor-pointer">Новое</button>
    </div>
)}