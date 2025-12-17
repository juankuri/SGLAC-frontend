export const mapOrderFromBackend = (order) => ({
  id: order.id,
  numero_orden: `ORD-${String(order.id).padStart(5, "0")}`,
  paciente: {
    nombre: order.patient.fullName.split(" ")[0] || "",
    apellido: order.patient.fullName.split(" ").slice(1).join(" "),
  },
  estudios: order.studies.map(s => ({
    id: s.study.id,
    nombre: s.study.name
  })),
  notas: order.notes,
  estado_orden: order.status,
  fecha: new Date(order.requestDateTime).toLocaleDateString("es-MX"),
  fecha_creacion: order.requestDateTime,
  fecha_modificacion: order.requestDateTime
});
