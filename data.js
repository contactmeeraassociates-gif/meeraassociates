/**
 * ============================================================================
 * MEERA ASSOCIATES - DATA STORE & HELPERS (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * 
 * SINGLE SOURCE OF TRUTH STORAGE KEYS:
 * ----------------------------------------------------------------------------
 * 1. `meera_dealers`: Array of all registered Dealer accounts.
 * 2. `meera_clients`: Array of all Client & Case records.
 * 3. Every Dealer possesses a unique `dealerId` generated ONCE at creation.
 * 4. Client assignments store BOTH `assignedDealerId` and `assignedDealerName`.
 * 5. Dealer Terminal filters strictly using `assignedDealerId === authenticatedUser.dealerId`.
 * ============================================================================
 */

// Helper: Generate Unique Dealer ID
function generateUniqueDealerId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return 'dealer_' + crypto.randomUUID().split('-')[0];
  }
  return 'dealer_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}

// Helper: Generate Unique Client/Case ID
function generateUniqueClientId() {
  const count = (MEERA_DATA.clientsList ? MEERA_DATA.clientsList.length : 0) + 1;
  return `CL${1000 + count}`;
}

// Helper: Format Indian Rupee Currency (e.g. ₹6,25,000.00)
function formatINR(amount) {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
}

// Helper: Get Today's Date in YYYY-MM-DD format using local time
function getTodayYYYYMMDD() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper: Format Display Date (e.g., "08 Aug 2026")
function formatDisplayDate(dateString) {
  if (!dateString) return '—';
  const dateObj = new Date(dateString);
  if (isNaN(dateObj.getTime())) return dateString;
  
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

// Helper: Format Timestamp (e.g., "08 Aug 2026, 12:05 PM")
function formatTimestamp(isoString) {
  if (!isoString) return '—';
  const dateObj = new Date(isoString);
  if (isNaN(dateObj.getTime())) return isoString;

  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Helper: Centralized Total Calculation (Total = Share Price * Quantity)
function calculateCaseTotal(sharePrice, quantity) {
  const price = parseFloat(sharePrice) || 0;
  const qty = parseInt(quantity, 10) || 0;
  if (price < 0 || qty < 0) return 0;
  return price * qty;
}

const MEERA_DATA = {
  CURRENT_ADMIN_ID: 'AD1001',
  CURRENT_ADMIN_NAME: 'Admin User',

  // --------------------------------------------------------------------------
  // Central Data Stores (Single Source of Truth)
  // --------------------------------------------------------------------------
  dealersList: [
    {
      dealerId: 'dealer_demo_001',
      dealerName: 'Rajesh Sharma',
      email: 'dealer@meera.com',
      mobile: '+91 98765 43210',
      username: 'dealer',
      password: 'dealer123',
      role: 'dealer',
      status: 'active',
      createdAt: '2026-08-01',
      lastLoginAt: '2026-08-08T10:30:00.000Z'
    }
  ],

  clientsList: [],
  notificationsList: [],

  // Helper: Append Timeline Event to Unified Client/Case Record
  addClientUpdateEvent: function(clientId, newStatus, message, notes, userId, userName, userRole) {
    const targetClient = this.clientsList.find(c => c.clientId === clientId);
    if (!targetClient) return false;

    const nowIso = new Date().toISOString();
    const eventMsg = message || newStatus;

    if (!targetClient.updates) targetClient.updates = [];
    if (!targetClient.clientUpdates) targetClient.clientUpdates = targetClient.updates;

    const updateObj = {
      status: newStatus,
      message: eventMsg,
      notes: notes || '',
      timestamp: nowIso,
      updatedBy: userName || 'System',
      updatedByRole: userRole || 'admin'
    };

    targetClient.updates.push(updateObj);

    // Latest Update column ALWAYS displays the newest timeline event
    targetClient.latestUpdate = eventMsg;
    targetClient.status = newStatus;
    targetClient.updatedAt = nowIso;
    targetClient.updatedBy = userName || 'System';
    targetClient.updatedByRole = userRole || 'admin';

    return true;
  },

  // Stats Definitions
  adminPrimaryStats: [
    { id: 'stat-total-dealers', title: 'Total Dealers', value: '1', period: 'Registered in database', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` },
    { id: 'stat-active-dealers', title: 'Active Dealers', value: '1', period: 'With portal access', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>` },
    { id: 'stat-total-clients', title: 'Total Clients & Cases', value: '0', period: 'Trading entries', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` },
    { id: 'stat-assigned-clients', title: 'Assigned Entries', value: '0', period: 'Linked to dealers', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>` }
  ],

  adminSecondaryStats: [
    { label: 'Pending Action', value: '0', badge: 'Reviewing', type: 'warning' },
    { label: 'Completed Cases', value: '0', badge: 'Executed', type: 'success' },
    { label: 'Unassigned Clients', value: '0', badge: 'Needs Dealer', type: 'info' },
    { label: 'Total Volume Executed', value: '₹0.00', badge: 'Realized', type: 'info' }
  ],

  dealerPrimaryStats: [
    { id: 'dstat-my-cases', title: 'MY ASSIGNED CLIENTS & CASES', value: '0', period: 'Assigned to my desk', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>` },
    { id: 'dstat-pending-cases', title: 'PENDING ACTION', value: '0', period: 'In progress', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>` },
    { id: 'dstat-completed-cases', title: 'COMPLETED CASES', value: '0', period: 'Executed', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>` },
    { id: 'dstat-this-month-vol', title: 'THIS MONTH VALUE', value: '₹0.00', period: 'Total Turnover', icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>` }
  ],

  dealerSecondaryStats: [
    { label: 'Documents Pending', value: '0', badge: 'Reviewing', type: 'info' },
    { label: 'Payment Pending', value: '0', badge: 'Finance', type: 'info' },
    { label: 'Shares Available', value: '0', badge: 'Ready', type: 'info' },
    { label: "Today's Activity", value: '0', badge: 'Log', type: 'info' }
  ]
};
