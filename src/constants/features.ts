export type FeatureScreen = {
  title: string;
  summary: string;
  columns: string[];
  empty: string;
};

export const FEATURE_SCREENS: Record<string, FeatureScreen> = {
  building: {
    title: 'Building and flats',
    summary: 'Create the building, set grace days and the late-fee rule, then add flats and monthly rent. Each tenant is due one month after move-in.',
    columns: ['Floor', 'Flat', 'Monthly rent'],
    empty: 'No flats are stored yet. Building APIs will fill this table.',
  },
  occupancyOwner: {
    title: 'Occupancy',
    summary: 'See every floor, flat, tenant, and the current stay.',
    columns: ['Floor', 'Flat', 'Tenant', 'Status'],
    empty: 'No occupancy rows yet.',
  },
  occupancyManager: {
    title: 'Occupancy',
    summary: 'See who lives in each flat.',
    columns: ['Flat', 'Tenant', 'Status'],
    empty: 'No occupancy rows yet.',
  },
  occupancyGuard: {
    title: 'Occupancy',
    summary: 'See flat number, tenant name, and tenant phone. Amounts stay hidden.',
    columns: ['Flat', 'Tenant', 'Phone'],
    empty: 'No occupancy rows yet.',
  },
  ledgerOwner: {
    title: 'Ledger',
    summary: 'See every tenant amount, late fee, and payment. Lines stay insert-only.',
    columns: ['Flat', 'Tenant', 'Type', 'Amount', 'Period'],
    empty: 'No ledger lines yet.',
  },
  complaintsOwner: {
    title: 'Complaints',
    summary: 'Read every complaint and close it. Complaint email never includes an amount.',
    columns: ['Complaint', 'Flat', 'Tenant', 'Category', 'Status'],
    empty: 'No complaints yet.',
  },
  complaintsTenant: {
    title: 'Complaints',
    summary: 'Submit a complaint for your occupied flat.',
    columns: ['Complaint', 'Category', 'Description', 'Status'],
    empty: 'You have not submitted a complaint yet.',
  },
  approvals: {
    title: 'Move-in and move-out approvals',
    summary: 'Approve manager requests, including damage on move-out.',
    columns: ['Flat', 'Tenant', 'Request', 'Status'],
    empty: 'No pending approvals.',
  },
  moveRequests: {
    title: 'Move requests',
    summary: 'Submit a move-in or move-out request for the owner to approve.',
    columns: ['Flat', 'Tenant', 'Request', 'Status'],
    empty: 'No move requests yet.',
  },
  repairs: {
    title: 'Repairs',
    summary: 'Assign the repair worker, flat, and time.',
    columns: ['Complaint', 'Flat', 'Category', 'Worker', 'Scheduled', 'Status'],
    empty: 'No repairs yet.',
  },
  payments: {
    title: 'Rent and payments',
    summary: 'Run monthly charges and record payments already received by the office. No card capture.',
    columns: ['Flat', 'Tenant', 'Type', 'Amount'],
    empty: 'No charges or payments yet.',
  },
  flat: {
    title: 'My flat',
    summary: 'See your own flat, amount, late fee, and how you paid.',
    columns: ['Flat', 'Amount', 'Late fee', 'Paid by'],
    empty: 'No current stay is stored for this account yet.',
  },
  guests: {
    title: 'Guests',
    summary: 'Approve a guest for your flat by name, phone, and date.',
    columns: ['Guest', 'Phone', 'Date', 'Flat'],
    empty: 'No guest approvals yet.',
  },
  gate: {
    title: 'Gate',
    summary: 'See who entered or left. Amounts stay hidden.',
    columns: ['Person', 'Flat', 'Direction', 'Time'],
    empty: 'No gate entries yet.',
  },
  approvedVisitors: {
    title: 'Approved visitors',
    summary: 'See approved guests and assigned workers, then check them in or out.',
    columns: ['Name', 'Flat', 'Kind', 'Date'],
    empty: 'No approved guests or assigned workers yet.',
  },
  visitorRegister: {
    title: 'Visitor register',
    summary: 'Record anyone who enters the building by name, phone, check-in time, and check-out time.',
    columns: ['Name', 'Phone', 'Check-in', 'Check-out'],
    empty: 'No visitor register entries yet.',
  },
};
