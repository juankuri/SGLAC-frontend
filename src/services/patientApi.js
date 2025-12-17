
const API_BASE_URL = "http://localhost:8080/api/patients";

const DEFAULT_PATIENT_ROLE_ID = 1;

const patientApi = {
  get: async (endpoint = "") => {
    const res = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!res.ok) throw new Error("Error al obtener pacientes");
    return res.json();
  },

  post: async (patientData) => {
    const res = await fetch(`${API_BASE_URL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patientData),
    });
    if (!res.ok) throw new Error("Error al crear paciente");
    return res.json();
  },

  put: async (id, updatedData) => {
    const res = await fetch(`${API_BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    if (!res.ok) throw new Error("Error al actualizar paciente");
    return res.json();
  },
};

const normalizeSexForBackend = (s) => {
  if (!s) return undefined;
  const up = s.toString().toUpperCase();
  if (up.startsWith("M")) return "MALE";
  if (up.startsWith("F")) return "FEMALE";
  return up;
};

const formatDateToISO = (value) => {
  if (!value) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (isNaN(d.getTime())) return undefined;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const generateUsername = (names, lastname, email) => {
  const first = (names || "").toString().trim().split(/\s+/)[0] || "";
  const last = (lastname || "").toString().trim().split(/\s+/)[0] || "";
  const base = (first + last).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (base.length >= 3) {
    const suffix = Math.floor(100 + Math.random() * 900);
    const candidate = `${base}${suffix}`;
    if (email && typeof email === "string") {
      const local = email.split("@")[0];
      if (candidate === email || candidate === local) {
        return `${candidate}${Math.floor(1 + Math.random() * 9)}`;
      }
    }
    return candidate;
  }
  if (email && typeof email === "string" && email.includes("@")) {
    const local = email.split("@")[0];
    const suffix = Math.floor(100 + Math.random() * 900);
    if (local && local.length >= 3) return `${local}${suffix}`;
    return `user${Math.floor(1000 + Math.random() * 9000)}`;
  }
  return `user${Math.floor(1000 + Math.random() * 9000)}`;
};

const create = async (patientData) => {
  let payload = patientData;

  if (!patientData.user) {
    const names = patientData.nombres || patientData.name || "";
    const lastname = patientData.primerApellido || patientData.lastname || "";
    const user = {
      names: names,
      lastname: lastname,
      username:
        patientData.username ||
        generateUsername(names, lastname, patientData.email),
      email: patientData.email,
      password: patientData.password || "",
      phoneNumber: patientData.phoneNumber,
      roleId: patientData.roleId || DEFAULT_PATIENT_ROLE_ID,
      sex: normalizeSexForBackend(
        patientData.sexo || patientData.gender || patientData.user?.sex
      ),
      dateOfBirth: formatDateToISO(
        patientData.fechaNacimiento || patientData.dateOfBirth
      ),
    };

    payload = {
      user,
      recordNumber:
        patientData.recordNumber || patientData.numeroExpediente || undefined,
    };
  }

  if (payload.user) {
    if (!payload.user.roleId) payload.user.roleId = DEFAULT_PATIENT_ROLE_ID;
    if (!payload.user.username)
      payload.user.username = generateUsername(
        payload.user.names,
        payload.user.lastname,
        payload.user.email
      );
    if (payload.user.email) {
      const local = String(payload.user.email).split("@")[0];
      if (
        payload.user.username === payload.user.email ||
        payload.user.username === local
      ) {
        payload.user.username = generateUsername(
          payload.user.names,
          payload.user.lastname,
          payload.user.email
        );
      }
    }
    if (typeof payload.user.password === "undefined")
      payload.user.password = "";
    if (payload.user.sex)
      payload.user.sex = normalizeSexForBackend(payload.user.sex);
    if (payload.user.dateOfBirth)
      payload.user.dateOfBirth = formatDateToISO(payload.user.dateOfBirth);
  }

  return await patientApi.post(payload);
};

const getAll = async () => {
  return await patientApi.get();
};

const update = async (id, data) => {
  return await patientApi.put(id, data);
};

const remove = async (id) => {
  const res = await fetch(`${API_BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar paciente");
  return res.status === 204 ? null : res.json();
};

export default {
  get: patientApi.get,
  post: patientApi.post,
  put: patientApi.put,
  create,
  getAll,
  update,
  delete: remove,
};
