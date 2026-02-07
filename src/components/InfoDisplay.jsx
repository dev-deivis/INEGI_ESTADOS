export default function InfoDisplay({ estado, municipio, localidad }) {
    if (!estado || !municipio || !localidad) {
        return null;
    }

    return (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-xl font-semibold text-purple-600 mb-4">
                📍 Información de la selección
            </h3>

            <div className="space-y-3">
                <div className="text-sm">
                    <strong className="text-gray-700 inline-block min-w-[140px]">Estado:</strong>
                    <span className="text-gray-900">{estado.nomgeo} ({estado.cve_ent})</span>
                </div>

                <div className="text-sm">
                    <strong className="text-gray-700 inline-block min-w-[140px]">Municipio:</strong>
                    <span className="text-gray-900">{municipio.nomgeo} ({municipio.cve_mun})</span>
                </div>

                <div className="text-sm">
                    <strong className="text-gray-700 inline-block min-w-[140px]">Localidad:</strong>
                    <span className="text-gray-900">{localidad.nomgeo} ({localidad.cve_loc})</span>
                </div>

                <div className="text-sm">
                    <strong className="text-gray-700 inline-block min-w-[140px]">Clave Geográfica:</strong>
                    <span className="text-gray-900">{localidad.cvegeo}</span>
                </div>

                {localidad.pob_total && (
                    <div className="text-sm">
                        <strong className="text-gray-700 inline-block min-w-[140px]">Población Total:</strong>
                        <span className="text-gray-900">{parseInt(localidad.pob_total).toLocaleString()}</span>
                    </div>
                )}

                {localidad.ambito && (
                    <div className="text-sm">
                        <strong className="text-gray-700 inline-block min-w-[140px]">Ámbito:</strong>
                        <span className="text-gray-900">{localidad.ambito}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
