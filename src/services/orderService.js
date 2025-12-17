/**
 * Calculate statistics for orders and results
 * @param {Array} orders - Array of order objects
 * @param {Array} results - Array of result objects
 * @returns {Object} Statistics object
 */
export const getOrderStats = (orders, results) => {
  return {
    pending: orders.filter((o) => o.estado_orden === "PENDING").length,
    inProgress: orders.filter((o) => o.estado_orden === "IN_PROGRESS").length,
    completed: orders.filter((o) => o.estado_orden === "COMPLETED").length,
    sent: orders.filter((o) => o.estado_orden === "SENT").length,
    pendingValidation: results.filter((r) => !r.validado).length,
  };
};

/**
 * Filter orders by search term and status
 * @param {Array} orders - Array of order objects
 * @param {string} searchTerm - Search term for filtering
 * @param {string} filterStatus - Status filter
 * @returns {Array} Filtered orders
 */
export const filterOrders = (orders, searchTerm, filterStatus) => {
  const term = (searchTerm || "").toString().toLowerCase();

  return orders.filter((order) => {
    let patientName = "";
    let patientRecord = "";

    if (order.paciente) {
      patientName = `${order.paciente.nombre || ""} ${
        order.paciente.apellido || ""
      }`.trim();
      patientRecord =
        order.paciente.numero_expediente || order.paciente.recordNumber || "";
    } else if (order.patient) {
      if (order.patient.fullName) patientName = order.patient.fullName;
      else if (order.patient.user) {
        const u = order.patient.user;
        patientName = `${u.names || ""} ${u.lastname || ""}`.trim();
      }
      patientRecord =
        order.patient.recordNumber || order.patient.record_number || "";
    }

    const inName = patientName.toLowerCase().includes(term);
    const inRecord = patientRecord.toLowerCase().includes(term);
    const matchesSearch = term === "" || inName || inRecord;

    const status = order.estado_orden || order.status || order.estado || "";
    const matchesFilter = filterStatus === "ALL" || status === filterStatus;

    return matchesSearch && matchesFilter;
  });
};

/**
 * Get order by ID
 * @param {Array} orders - Array of order objects
 * @param {number} orderId - Order ID to find
 * @returns {Object|null} Order object or null
 */
export const getOrderById = (orders, orderId) => {
  return orders.find((order) => order.id === orderId) || null;
};

/**
 * @param {number|string} value - Result value
 * @param {number} min - Minimum reference value
 * @param {number} max - Maximum reference value
 * @returns {boolean} True if within range
 */
export const isValueInRange = (value, min, max) => {
  const numValue = parseFloat(value);
  return !isNaN(numValue) && numValue >= min && numValue <= max;
};
