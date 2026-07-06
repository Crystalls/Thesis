

export default function LeftBar()  {

    return (
        <div className="lg:col-span-1 hidden lg:block">
            <nav className="space-y-2">
                <a href="#" className="flex items-center gap-2 rounded-xl text-md font-medium px-1.5 py-1.5 hover:bg-slate-900 transition-colors">
                <span>🔥</span>
                <p>Популярное</p>
                </a>
                <a href="#" className="flex items-center gap-2 rounded-xl text-md font-medium px-1.5 py-1.5 hover:bg-slate-900 transition-colors">
                <span>🕒</span>
                <p>Свежее</p>
                </a>
                <a href="#" className="flex items-center gap-2 rounded-xl text-md font-medium px-1.5 py-1.5 hover:bg-slate-900 transition-colors">
                <span>📖</span>
                <p>Моя лента</p>
                </a>
                <a href="#" className="flex items-center gap-2 rounded-xl text-md font-medium px-1.5 py-1.5 hover:bg-slate-900 transition-colors">
                <span>🔖</span>
                <p>Избранное</p>
                </a>
            </nav>
            <div className="mt-6 border-t border-slate-800/60 pt-4"></div>
            <div className="mt-3 px-4">
                <p className="uppercase text-xs font-bold ">Мои подписки</p>
                <div className="space-y-3 mt-4">
                    <a href="#" className="flex gap-2 items-center text-slate-400 hover:text-slate-200">
                        <span className="w-2 h-2 rounded-full bg-emerald-200"></span>
                        <p>gamedev</p>
                    </a>
                    <a href="#" className="flex gap-2 items-center text-slate-400 hover:text-slate-200">
                        <span className="w-2 h-2 rounded-full bg-lime-400"></span>
                        <p>production</p>
                    </a>
                </div>
            </div>
        </div>
)}

