export default function MapView() {
    return (
        <div className="lg:col-span-2 xl:col-span-3 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden group">
            {/* Map Placeholder */}
            <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <div className="text-center">
                    <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-700 mb-2">
                        map
                    </span>
                    <p className="text-sm text-slate-400 dark:text-slate-600">
                        Mapa interactivo se cargará aquí
                    </p>
                </div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                <button
                    className="glass-panel size-10 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700/90 shadow-lg transition-all"
                    title="Layers"
                >
                    <span className="material-symbols-outlined">layers</span>
                </button>
                <div className="glass-panel flex flex-col rounded-xl shadow-lg overflow-hidden">
                    <button
                        className="size-10 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700/90 transition-all border-b border-slate-200/50 dark:border-slate-600/50"
                        title="Zoom In"
                    >
                        <span className="material-symbols-outlined">add</span>
                    </button>
                    <button
                        className="size-10 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700/90 transition-all"
                        title="Zoom Out"
                    >
                        <span className="material-symbols-outlined">remove</span>
                    </button>
                </div>
            </div>

            {/* Map Marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative flex items-center justify-center">
                    <div className="absolute size-16 bg-primary/30 rounded-full animate-ping"></div>
                    <div className="relative size-4 bg-primary rounded-full border-2 border-white shadow-md"></div>
                </div>
            </div>

            {/* Bottom Legend */}
            <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 rounded-xl flex items-center gap-4 shadow-lg z-10">
                <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-primary"></span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Urban</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-accent"></span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">Rural</span>
                </div>
            </div>
        </div>
    );
}
