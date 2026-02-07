export default function Header() {
    return (
        <header className="h-16 flex items-center justify-between px-6 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-10">
            <div className="flex items-center gap-4">
                <button className="lg:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 hidden sm:block">
                    Dashboard Overview
                </h2>
            </div>

            <div className="flex items-center gap-4 flex-1 max-w-xl justify-end lg:justify-center px-4">
                <div className="relative w-full max-w-md hidden md:block">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <span className="material-symbols-outlined text-[20px]">search</span>
                    </span>
                    <input
                        className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-2 pl-10 pr-4 text-sm text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-primary placeholder:text-slate-400 transition-shadow"
                        placeholder="Search by Key or Location name..."
                        type="text"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <kbd className="hidden sm:inline-flex items-center h-5 border border-slate-300 dark:border-slate-600 rounded px-1.5 font-sans text-[10px] font-medium text-slate-400">
                            ⌘K
                        </kbd>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors rounded-lg relative">
                    <span className="material-symbols-outlined text-[22px]">notifications</span>
                    <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-surface-dark"></span>
                </button>
                <button className="p-2 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors rounded-lg">
                    <span className="material-symbols-outlined text-[22px]">help</span>
                </button>
            </div>
        </header>
    );
}
