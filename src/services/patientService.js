import patientApi from "./patientApi";

export const fetchPatients = async () => {
  return await patientApi.get();
};

export const createPatient = async (patientData) => {
  return await patientApi.post(patientData);
};

export const updatePatient = async (id, updatedData) => {
  return await patientApi.put(id, updatedData);
};

// Calcular edad
export const calculateAge = (birthDate) => {
  if (!birthDate) return "";
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate()))
    age--;
  return age;
};

export const filterPatients = (patients, searchTerm, sexFilter) => {
  const term = (searchTerm || "").toLowerCase();
  return (patients || []).filter((p) => {
    const firstName = p.user?.names || p.nombres || "";
    const lastName =
      p.user?.lastname || p.primerApellido || p.segundoApellido || "";
    const username = p.user?.username || p.usuario || "";
    const email = p.user?.email || p.email || "";
    const record =
      p.recordNumber || p.numeroExpediente || p.numero_expediente || "";

    const fullName = `${firstName} ${lastName}`.trim().toLowerCase();

    const matchesSearch =
      !term ||
      fullName.includes(term) ||
      username.toLowerCase().includes(term) ||
      record.toLowerCase().includes(term) ||
      email.toLowerCase().includes(term);

    const rawSex = (p.user?.sex || p.sexo || "").toString();
    const normalizeSex = (s) => {
      const up = (s || "").toString().toUpperCase();
      if (up === "MALE" || up === "M") return "MASCULINO";
      if (up === "FEMALE" || up === "F") return "FEMENINO";
      if (up === "MASCULINO" || up === "MASC") return "MASCULINO";
      if (up === "FEMENINO" || up === "FEM") return "FEMENINO";
      return up;
    };

    const sex = normalizeSex(rawSex);
    const matchesSex = sexFilter === "ALL" || sex === sexFilter;

    return matchesSearch && matchesSex;
  });
};

export const getPatientStats = (patients) => {
  const list = patients || [];
  const total = list.length;
  const active = list.filter((p) => p.activo).length;
  const normalizeSex = (s) => {
    const up = (s || "").toString().toUpperCase();
    if (up === "MALE" || up === "M") return "MASCULINO";
    if (up === "FEMALE" || up === "F") return "FEMENINO";
    if (up === "MASCULINO" || up === "MASC") return "MASCULINO";
    if (up === "FEMENINO" || up === "FEM") return "FEMENINO";
    return up;
  };

  const male = list.filter(
    (p) => normalizeSex(p.user?.sex || p.sexo) === "MASCULINO"
  ).length;
  const female = list.filter(
    (p) => normalizeSex(p.user?.sex || p.sexo) === "FEMENINO"
  ).length;
  return { total, active, male, female };
};

export const formatDate = (dateString) => {
  if (!dateString) return "Sin visitas";
  return new Date(dateString).toLocaleDateString("es-MX");
};

export const formatTime = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getEmptyPatientForm = () => ({
  nombres: "",
  primerApellido: "",
  segundoApellido: "",
  email: "",
  phoneNumber: "",
  fechaNacimiento: "",
  sexo: "",
  direccion: "",
  codigoPostal: "",
  ciudad: "",
  estado: "",
});
