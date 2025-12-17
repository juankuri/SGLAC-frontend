export const statusMap = {
  CREATED: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
};

export const mapOrderFromBackend = (order) => {
  const [nombre, ...apellido] = order.patient.fullName.split(" ");

  return {
    id: order.id,
    numero_orden: `ORD-${String(order.id).padStart(3, "0")}`,
    paciente: {
      nombre,
      apellido: apellido.join(" "),
      numero_expediente: "—",
    },
    estudios: order.studies.map((s) => ({
      id: s.study.id,
      nombre: s.study.name,
    })),
    notas: order.notes,
    estado_orden: statusMap[order.status] ?? order.status,
    fecha: new Date(order.requestDateTime).toLocaleDateString("es-MX"),
  };
};
