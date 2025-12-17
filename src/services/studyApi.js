const API_URL = "http://localhost:8080/api/studies";

const normalizeStudy = (study) => {
  if (!study) return study;
  return {
    id: study.id,
    nombre: study.name || study.nombre,
    name: study.name || study.nombre,
  };
};

export const fetchStudies = async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error cargando estudios");
    const studies = await res.json();
    return studies.map(normalizeStudy);
  } catch (error) {
    console.error("Error fetching studies:", error);
    throw error;
  }
};

export const getStudyById = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Error obteniendo estudio");
    const study = await res.json();
    return normalizeStudy(study);
  } catch (error) {
    console.error("Error fetching study:", error);
    throw error;
  }
};

export default {
  fetchStudies,
  getStudyById,
};