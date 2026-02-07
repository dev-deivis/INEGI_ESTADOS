export default function InfoCards({ localidad }) {
    if (!localidad) {
        return (
            <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-4 overflow-y-auto no-scrollbar pb-2">
                <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-center min-h-[200px]">
                    <p className="text-sm text-slate-400">Selecciona una localidad para ver información</p>
                </div>
            </div>
        );
    }

    return (
        <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-4 overflow-y-auto no-scrollbar pb-2">
            {/* Card 1: Main Details */}
            <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            Clave Geoestadística
                        </p>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                            {localidad.cvegeo || 'N/A'}
                        </h2>
                    </div>
                    <div className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Vigente
                    </div>
                </div>
                <div className="h-px bg-slate-100 dark:bg-slate-700 w-full my-1"></div>
                <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {localidad.nomgeo}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        {localidad.ambito || 'Localidad'}
                    </p>
                </div>
            </div>

            {/* Card 2: Location */}
            <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 mb-3 text-slate-800 dark:text-white">
                    <span className="material-symbols-outlined text-[20px] text-primary">my_location</span>
                    <h3 className="text-sm font-bold">Ubicación</h3>
                </div>
                <div className="space-y-3">
                    {localidad.latitud && (
                        <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase text-slate-400 font-semibold">Latitud</span>
                                <span className="text-sm font-mono text-slate-700 dark:text-slate-200">
                                    {parseFloat(localidad.latitud).toFixed(4)}° N
                                </span>
                            </div>
                            <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-[18px]">content_copy</span>
                            </button>
                        </div>
                    )}
                    {localidad.longitud && (
                        <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase text-slate-400 font-semibold">Longitud</span>
                                <span className="text-sm font-mono text-slate-700 dark:text-slate-200">
                                    {parseFloat(localidad.longitud).toFixed(4)}° W
                                </span>
                            </div>
                            <button className="text-slate-400 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-[18px]">content_copy</span>
                            </button>
                        </div>
                    )}
                </div>
                <button className="w-full mt-4 py-2 text-xs font-semibold text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">share_location</span>
                    Compartir Ubicación
                </button>
            </div>

            {/* Card 3: Population */}
            {localidad.pob_total && (
                <div className="bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex-1 min-h-[200px] flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-slate-800 dark:text-white">
                            <span className="material-symbols-outlined text-[20px] text-primary">groups</span>
                            <h3 className="text-sm font-bold">Población</h3>
                        </div>
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded">
                            +1.2%
                        </span>
                    </div>
                    <div className="mb-4">
                        <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {parseInt(localidad.pob_total).toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-400 ml-1">Habitantes</span>
                    </div>
                    {/* Simple Bar Chart */}
                    <div className="flex-1 flex items-end justify-between gap-2 min-h-[80px]">
                        <div className="flex flex-col items-center gap-1 w-full group cursor-pointer">
                            <div className="relative w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-full flex items-end overflow-hidden">
                                <div className="w-full bg-primary/40 group-hover:bg-primary/60 transition-all rounded-t-sm" style={{ height: '60%' }}></div>
                            </div>
                            <span className="text-[10px] text-slate-400">2010</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 w-full group cursor-pointer">
                            <div className="relative w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-full flex items-end overflow-hidden">
                                <div className="w-full bg-primary/60 group-hover:bg-primary/80 transition-all rounded-t-sm" style={{ height: '75%' }}></div>
                            </div>
                            <span className="text-[10px] text-slate-400">2015</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 w-full group cursor-pointer">
                            <div className="relative w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-full flex items-end overflow-hidden">
                                <div className="w-full bg-primary group-hover:bg-blue-500 transition-all rounded-t-sm" style={{ height: '90%' }}></div>
                            </div>
                            <span className="text-[10px] text-slate-900 dark:text-white font-bold">2020</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
