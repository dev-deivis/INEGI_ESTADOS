const API_BASE = 'https://gaia.inegi.org.mx/wscatgeo/v2';

/**
 * Obtiene la lista de todos los estados de México
 * @returns {Promise<Array>} Lista de estados
 */
export async function fetchEstados() {
  try {
    const response = await fetch(`${API_BASE}/mgee/`);
    
    if (!response.ok) {
      throw new Error('Error al cargar estados');
    }
    
    const data = await response.json();
    return data.datos || [];
  } catch (error) {
    console.error('Error fetching estados:', error);
    throw error;
  }
}

/**
 * Obtiene la lista de municipios de un estado específico
 * @param {string} cveEstado - Clave del estado
 * @returns {Promise<Array>} Lista de municipios
 */
export async function fetchMunicipios(cveEstado) {
  try {
    const response = await fetch(`${API_BASE}/mgem/${cveEstado}`);
    
    if (!response.ok) {
      throw new Error('Error al cargar municipios');
    }
    
    const data = await response.json();
    return data.datos || [];
  } catch (error) {
    console.error('Error fetching municipios:', error);
    throw error;
  }
}

/**
 * Obtiene la lista de localidades de un municipio específico
 * @param {string} cveEstado - Clave del estado
 * @param {string} cveMunicipio - Clave del municipio
 * @returns {Promise<Array>} Lista de localidades
 */
export async function fetchLocalidades(cveEstado, cveMunicipio) {
  try {
    const response = await fetch(`${API_BASE}/localidades/${cveEstado}/${cveMunicipio}`);
    
    if (!response.ok) {
      throw new Error('Error al cargar localidades');
    }
    
    const data = await response.json();
    return data.datos || [];
  } catch (error) {
    console.error('Error fetching localidades:', error);
    throw error;
  }
}
