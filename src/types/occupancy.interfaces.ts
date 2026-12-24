export type OtherOccupant = {
  name: string;
  relationship: string;
  age: number | null;
};

export type OccupancyApplication = {
  requestId: number;
  flatId: number;
  flatNumber: string;
  floor: string;
  tenantUserId: number;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  requestedByEmail: string;
  status: string;
  createdAt: string;
  dateOfBirth: string;
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  occupants: OtherOccupant[];
  occupation: string;
  neededUntil: string;
  requestedMoveIn: string;
  identityStatus: string;
  identityCheckedAt?: string;
  identityCheckedBy?: string;
  identityNote?: string;
  decisionNote?: string;
};

export type AvailableFlat = {
  id: number;
  floor: string;
  number: string;
  monthlyRent: number;
  furnishing: 'UNFURNISHED' | 'SEMI_FURNISHED' | 'FULLY_FURNISHED';
  description: string;
};

export type VacantFlat = {
  floor: string;
  number: string;
};

export type CurrentOccupancy = {
  flatNumber: string;
  floor: string;
  tenantName: string;
  tenantEmail?: string;
  tenantPhone?: string;
  moveIn?: string;
  lastPaymentDate?: string;
  lastComplaintAt?: string;
  lastComplaintCategory?: string;
  lastComplaintStatus?: string;
};

export type MoveOutRequest = {
  requestId: number;
  flatId: number;
  flatNumber: string;
  floor: string;
  tenantName: string;
  tenantEmail: string;
  requestedByEmail: string;
  status: string;
  moveDate?: string;
  damageAmount?: string;
  decisionNote?: string;
  createdAt: string;
};

export type OccupancyData = {
  availableFlats: AvailableFlat[];
  vacantFlats?: VacantFlat[];
  applications: OccupancyApplication[];
  currentOccupancy: CurrentOccupancy[];
  moveOutRequests?: MoveOutRequest[];
};

export type OccupancyApplicationRequest = {
  flatId: number;
  tenantEmail?: string;
  dateOfBirth: string;
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  occupants: OtherOccupant[];
  occupation: string;
  neededUntil: string;
  requestedMoveIn: string;
};
