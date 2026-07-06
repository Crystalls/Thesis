

export default function RightBar() {

    return (
        <div className="lg:col-span-1 hidden lg:block">
            <div className="bg-slate-900 p-6 border border-slate-800 h-auto rounded-xl px-4 hover:border-slate-500 transition-all shadow-lg">
                <h3 className="text-sm font-bold">Популярные блоги</h3>
                <ul className="mt-4 space-y-4">
                    <li className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-amber-200"></div>
                            <div>
                                <p className="text-xs font-bold">Админ_ПК</p>
                                <p className="text-[12px]">12.4 тыс подписчиков</p>
                            </div>
                        </div>
                        <button className="rounded-xl border border-slate-500 bg-slate-800 px-2 py-1.5 hover:border-slate-700 hover:bg-slate-500 cursor-pointer">Подписаться</button>
                    </li>
                    <li className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-200"></div>
                            <div>
                                <p className="text-xs font-bold">Video_Team</p>
                                <p className="text-[12px]">5.8 тыс подписчиков</p>
                            </div>
                        </div>
                        <button className="rounded-xl border border-slate-500 bg-slate-800 px-2 py-1.5 hover:border-slate-700 hover:bg-slate-500 cursor-pointer">Подписаться</button>
                    </li>
                </ul>
            </div>
        </div>
)}