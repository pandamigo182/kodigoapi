import api from './api';

// Función para obtener todos los bootcamps
export const getBootcamps = async () => {
  try {
    const response = await api.get('/bootcamps');
    return response.data; // Lista de bootcamps
  } catch (error) {
    throw error.response?.data?.message || 'Error al obtener bootcamps';
  }
};

// Función para obtener un bootcamp específico por ID
export const getBootcampById = async (id) => {
  try {
    const response = await api.get(`/bootcamps/${id}`);
    return response.data; // Detalles del bootcamp
  } catch (error) {
    throw error.response?.data?.message || 'Error al obtener bootcamp';
  }
};

// Función para inscribirse en un bootcamp
export const enrollBootcamp = async (bootcampId) => {
  try {
    const response = await api.post(`/bootcamps/${bootcampId}/enroll`);
    return response.data; // Confirmación de inscripción
  } catch (error) {
    throw error.response?.data?.message || 'Error al inscribirse en bootcamp';
  }
};
