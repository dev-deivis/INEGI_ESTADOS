'use client';

import { useState, useEffect } from 'react';
import { fetchEstados, fetchMunicipios, fetchLocalidades } from '../services/inegiApi';
import Sidebar from './Sidebar';
import Header from './Header';
import MapView from './MapView';
import InteractiveMap from './InteractiveMap';
import InfoCards from './InfoCards';
import LoadingSpinner from './LoadingSpinner';
import SearchableSelect from './SearchableSelect';

export default function Dashboard() {
    // Estados para los datos
    const [estados, setEstados] = useState([]);
    const [municipios, setMunicipios] = useState([]);
    const [localidades, setLocalidades] = useState([]);

    // Estados para las selecciones
    const [estadoSeleccionado, setEstadoSeleccionado] = useState(null);
    const [municipioSeleccionado, setMunicipioSeleccionado] = useState(null);
    const [localidadSeleccionada, setLocalidadSeleccionada] = useState(null);

    // Estados para loading
    const [loadingEstados, setLoadingEstados] = useState(false);
    const [loadingMunicipios, setLoadingMunicipios] = useState(false);
    const [loadingLocalidades, setLoadingLocalidades] = useState(false);

    // Estado para errores
    const [error, setError] = useState('');

    // Cargar estados al montar el componente
    useEffect(() => {
        cargarEstados();
    }, []);

    const cargarEstados = async () => {
        try {
            setLoadingEstados(true);
            setError('');
            const data = await fetchEstados();
            setEstados(data);
        } catch (err) {
            setError('Error al cargar los estados. Por favor, intenta de nuevo.');
            console.error(err);
        } finally {
            setLoadingEstados(false);
        }
    };

    const handleEstadoChange = async (cveEstado) => {
        if (!cveEstado) {
            setEstadoSeleccionado(null);
            setMunicipios([]);
            setLocalidades([]);
            setMunicipioSeleccionado(null);
            setLocalidadSeleccionada(null);
            return;
        }

        const estado = estados.find((e) => e.cve_ent === cveEstado);
        setEstadoSeleccionado(estado);

        // Resetear municipios y localidades
        setMunicipios([]);
        setLocalidades([]);
        setMunicipioSeleccionado(null);
        setLocalidadSeleccionada(null);

        // Cargar municipios
        try {
            setLoadingMunicipios(true);
            setError('');
            const data = await fetchMunicipios(cveEstado);
            setMunicipios(data);
        } catch (err) {
            setError('Error al cargar los municipios. Por favor, intenta de nuevo.');
            console.error(err);
        } finally {
            setLoadingMunicipios(false);
        }
    };

    const handleMunicipioChange = async (cveMunicipio) => {
        if (!cveMunicipio) {
            setMunicipioSeleccionado(null);
            setLocalidades([]);
            setLocalidadSeleccionada(null);
            return;
        }

        const municipio = municipios.find((m) => m.cve_mun === cveMunicipio);
        setMunicipioSeleccionado(municipio);

        // Resetear localidades
        setLocalidades([]);
        setLocalidadSeleccionada(null);

        // Cargar localidades
        try {
            setLoadingLocalidades(true);
            setError('');
            const data = await fetchLocalidades(estadoSeleccionado.cve_ent, cveMunicipio);
            setLocalidades(data);
        } catch (err) {
            setError('Error al cargar las localidades. Por favor, intenta de nuevo.');
            console.error(err);
        } finally {
            setLoadingLocalidades(false);
        }
    };

    const handleLocalidadChange = (cveLocalidad) => {
        if (!cveLocalidad) {
            setLocalidadSeleccionada(null);
            return;
        }

        const localidad = localidades.find((l) => l.cve_loc === cveLocalidad);
        setLocalidadSeleccionada(localidad);
    };

    const handleClearAll = () => {
        setEstadoSeleccionado(null);
        setMunicipioSeleccionado(null);
        setLocalidadSeleccionada(null);
        setMunicipios([]);
        setLocalidades([]);
    };

    return (
        <div className="flex h-screen w-full overflow-hidden">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Header */}
                <Header />

                {/* Main Scrollable Content */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-6">
                    {/* Cascading Selectors Panel */}
                    <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-800">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">layers</span>
                                <h3 className="text-base font-bold text-slate-800 dark:text-white">
                                    Selección Territorial
                                </h3>
                            </div>
                            <button
                                onClick={handleClearAll}
                                className="text-xs font-medium text-primary hover:text-primary-dark dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                Clear All
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Estado Selector */}
                            <SearchableSelect
                                label="Estado (AGEE)"
                                placeholder="Buscar estado..."
                                options={estados}
                                value={estadoSeleccionado?.cve_ent || ''}
                                onChange={handleEstadoChange}
                                disabled={false}
                                loading={loadingEstados}
                                getOptionLabel={(option) => option.nomgeo}
                                getOptionValue={(option) => option.cve_ent}
                            />

                            {/* Municipio Selector */}
                            <SearchableSelect
                                label="Municipio (AGEM)"
                                placeholder={!estadoSeleccionado ? 'Primero selecciona un estado' : 'Buscar municipio...'}
                                options={municipios}
                                value={municipioSeleccionado?.cve_mun || ''}
                                onChange={handleMunicipioChange}
                                disabled={!estadoSeleccionado}
                                loading={loadingMunicipios}
                                getOptionLabel={(option) => option.nomgeo}
                                getOptionValue={(option) => option.cve_mun}
                            />

                            {/* Localidad Selector */}
                            <SearchableSelect
                                label="Localidad (LOC)"
                                placeholder={!municipioSeleccionado ? 'Primero selecciona un municipio' : 'Buscar localidad...'}
                                options={localidades}
                                value={localidadSeleccionada?.cve_loc || ''}
                                onChange={handleLocalidadChange}
                                disabled={!municipioSeleccionado}
                                loading={loadingLocalidades}
                                getOptionLabel={(option) => option.nomgeo}
                                getOptionValue={(option) => option.cve_loc}
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg text-sm">
                                {error}
                            </div>
                        )}
                    </div>

                    {/* Split Content: Map & Stats */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 h-[600px] lg:h-[calc(100vh-280px)] min-h-[500px]">
                        {/* Map Container */}
                        {localidadSeleccionada ? (
                            <InteractiveMap
                                latitude={localidadSeleccionada.latitud ? parseFloat(localidadSeleccionada.latitud) : 21.8853}
                                longitude={localidadSeleccionada.longitud ? parseFloat(localidadSeleccionada.longitud) : -102.2916}
                                locationName={localidadSeleccionada.nomgeo}
                            />
                        ) : (
                            <MapView />
                        )}

                        {/* Right Sidebar Data Cards */}
                        <InfoCards localidad={localidadSeleccionada} />
                    </div>
                </div>
            </main>
        </div>
    );
}
