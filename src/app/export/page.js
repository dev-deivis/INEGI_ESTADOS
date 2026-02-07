'use client';

import { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import { exportToPDF, exportToCSV, exportToExcel, exportToGeoJSON, exportToKML, exportToShapefile } from '../../utils/exportUtils';

export default function ExportPage() {
    const [pdfType, setPdfType] = useState('complete');
    const [includeCharts, setIncludeCharts] = useState(true);
    const [csvFormat, setCsvFormat] = useState('csv');
    const [delimiter, setDelimiter] = useState(',');
    const [recentReports] = useState([
        {
            name: 'Demografía_Ags_2024.pdf',
            location: 'Aguascalientes, Ags.',
            date: 'Oct 24, 2023',
            format: 'PDF'
        },
        {
            name: 'Export_Census_Data_v2.csv',
            location: 'Calvillo, Ags.',
            date: 'Oct 22, 2023',
            format: 'CSV'
        },
        {
            name: 'Geo_Boundaries_Full.json',
            location: 'Estado de México',
            date: 'Sep 15, 2023',
            format: 'JSON'
        }
    ]);

    // Sample location data (in real app, this would come from context/props)
    const locationData = {
        estado: 'Aguascalientes',
        municipio: 'Aguascalientes',
        localidad: 'Aguascalientes',
        cvegeo: '01001',
        poblacion: 948990,
        latitud: '21.8853',
        longitud: '-102.2916',
        ambito: 'Urbano'
    };

    const handlePDFExport = () => {
        exportToPDF(locationData, { includeCharts, reportType: pdfType });
    };

    const handleCSVExport = () => {
        if (csvFormat === 'csv') {
            exportToCSV(locationData, delimiter);
        } else {
            exportToExcel(locationData);
        }
    };

    const handleGeoJSONExport = () => {
        exportToGeoJSON(locationData);
    };

    const handleKMLExport = () => {
        exportToKML(locationData);
    };

    const handleShapefileExport = () => {
        exportToShapefile(locationData);
    };

    return (
        <div className="flex h-screen w-full overflow-hidden">
            <Sidebar />

            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                <Header />

                <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
                    {/* Location Summary Card */}
                    <div className="w-full bg-gradient-to-r from-surface-light to-blue-50/50 dark:from-surface-dark dark:to-blue-900/10 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="size-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary dark:text-blue-400">
                                <span className="material-symbols-outlined text-[28px]">location_on</span>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                                    Ubicación Seleccionada
                                </p>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                    {locationData.localidad}, {locationData.estado.substring(0, 3)}.
                                </h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                    <span className="font-mono">CVE: {locationData.cvegeo}</span>
                                    <span className="inline-block size-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                    <span>Zona Metropolitana</span>
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Datos Vigentes 2024
                            </div>
                        </div>
                    </div>

                    {/* Export Cards Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* PDF Export Card */}
                        <div className="lg:col-span-6 bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col sm:flex-row">
                            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="material-symbols-outlined text-primary text-[24px]">picture_as_pdf</span>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Reporte PDF</h3>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                                        Genera un documento oficial con mapas detallados, tablas censales y análisis demográfico.
                                    </p>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Tipo de Reporte
                                            </label>
                                            <div className="flex gap-3">
                                                <label className="flex-1 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="pdf_type"
                                                        checked={pdfType === 'complete'}
                                                        onChange={() => setPdfType('complete')}
                                                        className="peer sr-only"
                                                    />
                                                    <div className="px-3 py-2 text-center text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:bg-primary/10 peer-checked:text-primary peer-checked:border-primary transition-all">
                                                        Completo
                                                    </div>
                                                </label>
                                                <label className="flex-1 cursor-pointer">
                                                    <input
                                                        type="radio"
                                                        name="pdf_type"
                                                        checked={pdfType === 'summary'}
                                                        onChange={() => setPdfType('summary')}
                                                        className="peer sr-only"
                                                    />
                                                    <div className="px-3 py-2 text-center text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 peer-checked:bg-primary/10 peer-checked:text-primary peer-checked:border-primary transition-all">
                                                        Resumido
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-700 dark:text-slate-300">Incluir Gráficos</span>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={includeCharts}
                                                    onChange={(e) => setIncludeCharts(e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/30 dark:peer-focus:ring-primary/80 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={handlePDFExport}
                                    className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl transition-colors shadow-lg shadow-primary/20"
                                >
                                    <span className="material-symbols-outlined">download</span>
                                    Descargar PDF
                                </button>
                            </div>
                            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 flex items-center justify-center min-w-[200px] border-l border-slate-100 dark:border-slate-800/50">
                                <div className="paper-preview w-32 h-44 rounded-sm flex flex-col p-3 gap-2 opacity-90 rotate-2 transition-transform hover:rotate-0 duration-300">
                                    <div className="h-2 w-16 bg-slate-800 dark:bg-slate-600 rounded-full opacity-20 mb-2"></div>
                                    <div className="w-full aspect-video bg-blue-100 dark:bg-blue-900/40 rounded-sm border border-blue-200 dark:border-blue-800/30"></div>
                                    <div className="space-y-1.5 mt-1">
                                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                        <div className="h-1.5 w-5/6 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                        <div className="h-1.5 w-4/6 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CSV/Excel Export Card */}
                        <div className="lg:col-span-3 bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-accent text-[24px]">table_view</span>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                                    Datos Estructurados
                                </h3>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex-1">
                                Exportación raw para análisis en Excel, SPSS o R.
                            </p>
                            <div className="space-y-4 mb-6">
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => setCsvFormat('csv')}
                                        className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-colors ${csvFormat === 'csv'
                                                ? 'border-primary bg-primary/5 text-primary'
                                                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'
                                            }`}
                                    >
                                        <span className="material-symbols-outlined mb-1">description</span>
                                        <span className="text-xs font-bold">CSV</span>
                                    </button>
                                    <button
                                        onClick={() => setCsvFormat('excel')}
                                        className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-colors ${csvFormat === 'excel'
                                                ? 'border-primary bg-primary/5 text-primary'
                                                : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400'
                                            }`}
                                    >
                                        <span className="material-symbols-outlined mb-1">grid_on</span>
                                        <span className="text-xs font-bold">Excel</span>
                                    </button>
                                </div>
                                {csvFormat === 'csv' && (
                                    <div>
                                        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                            Delimitador
                                        </label>
                                        <select
                                            value={delimiter}
                                            onChange={(e) => setDelimiter(e.target.value)}
                                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 focus:ring-primary focus:border-primary py-2 px-3"
                                        >
                                            <option value=",">Coma (,)</option>
                                            <option value=";">Punto y coma (;)</option>
                                            <option value="\t">Tabulador (\t)</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={handleCSVExport}
                                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined text-[18px]">download</span>
                                Descargar Archivo
                            </button>
                        </div>

                        {/* GIS Resources Card */}
                        <div className="lg:col-span-3 bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-purple-500 text-[24px]">hub</span>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                                    Recursos SIG
                                </h3>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex-1">
                                Formatos vectoriales para integración con sistemas GIS y Apps.
                            </p>
                            <div className="space-y-3 mb-6">
                                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
                                            JSON
                                        </span>
                                        <span className="text-xs text-slate-500">GeoJSON</span>
                                    </div>
                                    <button
                                        onClick={handleGeoJSONExport}
                                        className="text-slate-400 hover:text-purple-500 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">download</span>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">KML</span>
                                        <span className="text-xs text-slate-500">Google Earth</span>
                                    </div>
                                    <button
                                        onClick={handleKMLExport}
                                        className="text-slate-400 hover:text-blue-500 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">download</span>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-mono font-bold text-orange-600 dark:text-orange-400">
                                            SHP
                                        </span>
                                        <span className="text-xs text-slate-500">Shapefile</span>
                                    </div>
                                    <button
                                        onClick={handleShapefileExport}
                                        className="text-slate-400 hover:text-orange-500 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">download</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Reports Table */}
                    <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Reportes Recientes</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold tracking-wider">
                                        <th className="px-6 py-4">Nombre del Reporte</th>
                                        <th className="px-6 py-4">Ubicación</th>
                                        <th className="px-6 py-4">Fecha</th>
                                        <th className="px-6 py-4">Formato</th>
                                        <th className="px-6 py-4 text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                                    {recentReports.map((report, index) => (
                                        <tr
                                            key={index}
                                            className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                                        >
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                                {report.name}
                                            </td>
                                            <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                                {report.location}
                                            </td>
                                            <td className="px-6 py-4 text-slate-500">{report.date}</td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold ${report.format === 'PDF'
                                                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                            : report.format === 'CSV'
                                                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                                : 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                                        }`}
                                                >
                                                    {report.format}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-primary hover:text-primary-dark font-medium text-xs flex items-center justify-end gap-1 ml-auto">
                                                    <span className="material-symbols-outlined text-[16px]">replay</span>
                                                    Re-descargar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
