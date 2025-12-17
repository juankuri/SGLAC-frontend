const API_URL = "http://localhost:8080/api/orders";

/**
 * Normalize backend response to frontend format
 * Backend sends: { id, name }
 * Frontend expects: { id, nombre, name }
 */
const normalizeStudy = (study) => {
  if (!study) return study;
  return {
    ...study,
    nombre: study.name || study.nombre, // Map name -> nombre
    name: study.name || study.nombre,   // Keep name too
  };
};

const normalizeOrder = (order) => {
  if (!order) return order;
  
  // Normalize studies array
  if (order.studies && Array.isArray(order.studies)) {
    order.studies = order.studies.map(s => {
      // Backend returns { study: { id, name } }
      if (s.study) {
        return normalizeStudy(s.study);
      }
      return normalizeStudy(s);
    });
  }
  
  return order;
};

export const createOrder = async (orderDTO) => {
  let payload = orderDTO;

  // Map Spanish keys to English
  if (!orderDTO.patientId && (orderDTO.pacienteId || orderDTO.paciente)) {
    const patientId = orderDTO.pacienteId || (orderDTO.paciente && orderDTO.paciente.id);
    payload = { ...payload, patientId };
  }

  if (!payload.labTechnicianId) {
    if (orderDTO._labTechId) payload.labTechnicianId = orderDTO._labTechId;
    else if (orderDTO.labTechnicianId) payload.labTechnicianId = orderDTO.labTechnicianId;
    else payload.labTechnicianId = 1;
  }

  if (!payload.notes && (orderDTO.notas || orderDTO.note)) {
    payload.notes = orderDTO.notas || orderDTO.note;
  }

  // Normalize studies: array of ids -> array of {studyId}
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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Error ${res.status}: ${res.statusText}`);
  }

  const order = await res.json();
  return normalizeOrder(order);
};

export const fetchOrders = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error cargando órdenes");
  const orders = await res.json();
  return orders.map(normalizeOrder);
};

export const updateOrderStatus = async (id, status) => {
  const res = await fetch(`${API_URL}/status/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Error actualizando estado");
  const order = await res.json();
  return normalizeOrder(order);
};

export const getOrderById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Error obteniendo orden");
  const order = await res.json();
  return normalizeOrder(order);
};

export const update = async (id, payload) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `Error ${res.status}: ${res.statusText}`);
  }

  const order = await res.json();
  return normalizeOrder(order);
};

export const create = createOrder;
export const getAll = fetchOrders;

export default {
  create,
  getAll,
  update,
  updateOrderStatus,
  getOrderById,
};