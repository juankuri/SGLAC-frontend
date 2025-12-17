const API_URL = "http://localhost:8080/api/orders";

export const createOrder = async (orderDTO) => {
  // Normalize incoming orderDTO to backend shape:
  // { patientId, labTechnicianId, notes, studies: [{studyId}] }
  let payload = orderDTO;

  // If caller used Spanish-like keys or form data, map them
  if (!orderDTO.patientId && (orderDTO.pacienteId || orderDTO.paciente)) {
    const patientId =
      orderDTO.pacienteId || (orderDTO.paciente && orderDTO.paciente.id);
    payload = { ...payload, patientId };
  }

  if (!payload.labTechnicianId) {
    // allow passing lab tech id as second arg via orderDTO._labTechId or use default 1
    if (orderDTO._labTechId) payload.labTechnicianId = orderDTO._labTechId;
    else if (orderDTO.labTechnicianId)
      payload.labTechnicianId = orderDTO.labTechnicianId;
    else payload.labTechnicianId = 1; // default
  }

  if (!payload.notes && (orderDTO.notas || orderDTO.note)) {
    payload.notes = orderDTO.notas || orderDTO.note;
  }

  // Normalize studies: accept array of ids, array of {studyId} or array of objects with id
  if (orderDTO.estudios && !payload.studies) {
    payload.studies = orderDTO.estudios.map((s) => {
      if (typeof s === "number") return { studyId: s };
      if (s && s.studyId) return { studyId: s.studyId };
      if (s && s.id) return { studyId: s.id };
      return s;
    });
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
};

export const fetchOrders = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error cargando órdenes");
  return res.json();
};

export const updateOrderStatus = async (id, status) => {
  // Backend expects PUT /status/{id} with body { "status": "NEW_STATUS" }
  const res = await fetch(`${API_URL}/status/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Error actualizando estado");
  return res.json();
};

export const getOrderById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error obteniendo orden");
  return res.json();
};

export const create = createOrder;
export const getAll = fetchOrders;

export const update = async (id, payload) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
};

export default {
  create,
  getAll,
  update,
  updateOrderStatus,
  getOrderById,
};
