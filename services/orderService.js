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
  return orders.filter((order) => {
    const matchesSearch =
      order.paciente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.paciente.apellido
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      order.paciente.numero_expediente
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesFilter =
      filterStatus === "ALL" || order.estado_orden === filterStatus;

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
 * Check if a result value is within normal range
 * @param {number|string} value - Result value
 * @param {number} min - Minimum reference value
 * @param {number} max - Maximum reference value
 * @returns {boolean} True if within range
 */
export const isValueInRange = (value, min, max) => {
  const numValue = parseFloat(value);
  return !isNaN(numValue) && numValue >= min && numValue <= max;
};
