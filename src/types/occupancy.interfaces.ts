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
};

export type CurrentOccupancy = {
  flatNumber: string;
  floor: string;
  tenantName: string;
};

export type OccupancyData = {
  availableFlats: AvailableFlat[];
  applications: OccupancyApplication[];
  currentOccupancy: CurrentOccupancy[];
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
};
