'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
    const pathname = usePathname();
    return (
        <aside className="glass-panel w-72 flex-shrink-0 flex flex-col h-full border-r border-slate-200 dark:border-slate-800 z-20">
            {/* Logo Section */}
            <div className="p-6 flex items-center gap-3">
                <div className="flex items-center justify-center size-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-blue-500/30">
                    <span className="material-symbols-outlined">travel_explore</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">
                        INEGI Explorer
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">
                        Geographic Data Tool
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 flex flex-col gap-2 overflow-y-auto no-scrollbar">
                <div className="px-2 py-1">
                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                        Main Menu
                    </p>
                </div>

                <Link
                    href="/"
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors ${pathname === '/'
                            ? 'bg-primary/10 text-primary dark:text-blue-400'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                >
                    <span className={`material-symbols-outlined text-[20px] ${pathname === '/' ? 'filled' : ''}`}>
                        dashboard
                    </span>
                    <span className="text-sm">Dashboard</span>
                </Link>

                <Link
                    href="/export"
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-colors group ${pathname === '/export'
                            ? 'bg-primary/10 text-primary dark:text-blue-400'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                >
                    <span className={`material-symbols-outlined text-[20px] ${pathname === '/export' ? 'filled' : ''} group-hover:text-slate-900 dark:group-hover:text-white transition-colors`}>
                        dataset
                    </span>
                    <span className="text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        Data Export
                    </span>
                </Link>

                <a
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium group"
                    href="#"
                >
                    <span className="material-symbols-outlined text-[20px] group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        api
                    </span>
                    <span className="text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        API Settings
                    </span>
                </a>

                <a
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium group"
                    href="#"
                >
                    <span className="material-symbols-outlined text-[20px] group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        bookmark
                    </span>
                    <span className="text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        Saved Locations
                    </span>
                </a>

                <div className="px-2 py-1 mt-4">
                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                        Filters
                    </p>
                </div>

                <a
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium group"
                    href="#"
                >
                    <span className="material-symbols-outlined text-[20px] group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        filter_alt
                    </span>
                    <span className="text-sm group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        Recent Filters
                    </span>
                </a>
            </nav>

            {/* User Profile */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-full size-9 shrink-0 flex items-center justify-center text-white font-bold text-sm">
                        RM
                    </div>
                    <div className="flex flex-col min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            Ricardo M.
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            Analyst
                        </p>
                    </div>
                    <button className="ml-auto text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <span className="material-symbols-outlined text-[20px]">settings</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
