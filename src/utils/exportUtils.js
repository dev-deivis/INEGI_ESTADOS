import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

// Export data as PDF
export const exportToPDF = (locationData, options = {}) => {
    const { includeCharts = true, reportType = 'complete' } = options;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235); // primary color
    doc.text('INEGI Explorer - Reporte Geográfico', pageWidth / 2, 20, { align: 'center' });

    // Location info
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Ubicación: ${locationData.estado || 'N/A'}`, 20, 35);
    doc.text(`Municipio: ${locationData.municipio || 'N/A'}`, 20, 42);
    doc.text(`Localidad: ${locationData.localidad || 'N/A'}`, 20, 49);

    // Geographic key
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Clave Geoestadística: ${locationData.cvegeo || 'N/A'}`, 20, 56);

    // Line separator
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 60, pageWidth - 20, 60);

    // Data table
    let yPosition = 70;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Datos Demográficos', 20, yPosition);

    const tableData = [
        ['Población Total', locationData.poblacion?.toLocaleString() || 'N/A'],
        ['Latitud', locationData.latitud || 'N/A'],
        ['Longitud', locationData.longitud || 'N/A'],
        ['Ámbito', locationData.ambito || 'N/A'],
    ];

    doc.autoTable({
        startY: yPosition + 5,
        head: [['Campo', 'Valor']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [37, 99, 235] },
        margin: { left: 20, right: 20 },
    });

    if (reportType === 'complete') {
        // Add more detailed information
        yPosition = doc.lastAutoTable.finalY + 15;
        doc.setFontSize(14);
        doc.text('Información Adicional', 20, yPosition);

        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);
        doc.text('Este reporte fue generado automáticamente por INEGI Explorer.', 20, yPosition + 10);
        doc.text(`Fecha de generación: ${new Date().toLocaleDateString('es-MX')}`, 20, yPosition + 17);
    }

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.text(
            `Página ${i} de ${pageCount}`,
            pageWidth / 2,
            doc.internal.pageSize.getHeight() - 10,
            { align: 'center' }
        );
    }

    // Save
    const fileName = `Reporte_${locationData.localidad || 'INEGI'}_${new Date().getTime()}.pdf`;
    doc.save(fileName);

    return fileName;
};

// Export data as CSV
export const exportToCSV = (locationData, delimiter = ',') => {
    const headers = ['Campo', 'Valor'];
    const rows = [
        ['Estado', locationData.estado || ''],
        ['Municipio', locationData.municipio || ''],
        ['Localidad', locationData.localidad || ''],
        ['Clave Geoestadística', locationData.cvegeo || ''],
        ['Población Total', locationData.poblacion || ''],
        ['Latitud', locationData.latitud || ''],
        ['Longitud', locationData.longitud || ''],
        ['Ámbito', locationData.ambito || ''],
    ];

    const csvContent = [
        headers.join(delimiter),
        ...rows.map(row => row.join(delimiter))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const fileName = `Export_${locationData.localidad || 'INEGI'}_${new Date().getTime()}.csv`;
    saveAs(blob, fileName);

    return fileName;
};

// Export data as Excel
export const exportToExcel = (locationData) => {
    const data = [
        ['Campo', 'Valor'],
        ['Estado', locationData.estado || ''],
        ['Municipio', locationData.municipio || ''],
        ['Localidad', locationData.localidad || ''],
        ['Clave Geoestadística', locationData.cvegeo || ''],
        ['Población Total', locationData.poblacion || ''],
        ['Latitud', locationData.latitud || ''],
        ['Longitud', locationData.longitud || ''],
        ['Ámbito', locationData.ambito || ''],
    ];

    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Datos Geográficos');

    const fileName = `Export_${locationData.localidad || 'INEGI'}_${new Date().getTime()}.xlsx`;
    XLSX.writeFile(wb, fileName);

    return fileName;
};

// Export as GeoJSON
export const exportToGeoJSON = (locationData) => {
    const geoJSON = {
        type: 'FeatureCollection',
        features: [
            {
                type: 'Feature',
                geometry: {
                    type: 'Point',
                    coordinates: [
                        parseFloat(locationData.longitud) || 0,
                        parseFloat(locationData.latitud) || 0
                    ]
                },
                properties: {
                    name: locationData.localidad || 'N/A',
                    estado: locationData.estado || 'N/A',
                    municipio: locationData.municipio || 'N/A',
                    cvegeo: locationData.cvegeo || 'N/A',
                    poblacion: locationData.poblacion || 0,
                    ambito: locationData.ambito || 'N/A',
                }
            }
        ]
    };

    const blob = new Blob([JSON.stringify(geoJSON, null, 2)], { type: 'application/json' });
    const fileName = `Geo_${locationData.localidad || 'INEGI'}_${new Date().getTime()}.geojson`;
    saveAs(blob, fileName);

    return fileName;
};

// Export as KML
export const exportToKML = (locationData) => {
    const kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${locationData.localidad || 'Ubicación INEGI'}</name>
    <description>Datos geográficos exportados desde INEGI Explorer</description>
    <Placemark>
      <name>${locationData.localidad || 'N/A'}</name>
      <description>
        Estado: ${locationData.estado || 'N/A'}
        Municipio: ${locationData.municipio || 'N/A'}
        CVE: ${locationData.cvegeo || 'N/A'}
        Población: ${locationData.poblacion?.toLocaleString() || 'N/A'}
      </description>
      <Point>
        <coordinates>${locationData.longitud || 0},${locationData.latitud || 0},0</coordinates>
      </Point>
    </Placemark>
  </Document>
</kml>`;

    const blob = new Blob([kml], { type: 'application/vnd.google-earth.kml+xml' });
    const fileName = `Geo_${locationData.localidad || 'INEGI'}_${new Date().getTime()}.kml`;
    saveAs(blob, fileName);

    return fileName;
};

// Export as Shapefile metadata (simplified - actual shapefile requires binary format)
export const exportToShapefile = (locationData) => {
    // For a real shapefile, you'd need a library like shpjs
    // This creates a simple text file with shapefile-compatible data
    const shpData = {
        type: 'Point',
        coordinates: [parseFloat(locationData.longitud) || 0, parseFloat(locationData.latitud) || 0],
        attributes: {
            NAME: locationData.localidad || 'N/A',
            ESTADO: locationData.estado || 'N/A',
            MUNICIPIO: locationData.municipio || 'N/A',
            CVEGEO: locationData.cvegeo || 'N/A',
            POBLACION: locationData.poblacion || 0,
            AMBITO: locationData.ambito || 'N/A',
        }
    };

    const blob = new Blob([JSON.stringify(shpData, null, 2)], { type: 'application/json' });
    const fileName = `Shapefile_${locationData.localidad || 'INEGI'}_${new Date().getTime()}.json`;
    saveAs(blob, fileName);

    return fileName;
};
