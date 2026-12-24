export type BuildingRequest = {
  name: string;
  timeZone: string;
  dueDay: number;
  graceDays: number;
  feeType: 'FIXED' | 'PERCENT';
  feeAmount: number;
};

export type BuildingView = BuildingRequest & { id: number; createdAt: string; modifiedAt: string };
export type FlatFurnishing = 'UNFURNISHED' | 'SEMI_FURNISHED' | 'FULLY_FURNISHED';
export type FlatRequest = { floor: string; number: string; monthlyRent: number; furnishing: FlatFurnishing; description: string };
export type FlatView = FlatRequest & { id: number; createdAt: string; modifiedAt: string };
export type BuildingStaffView = { userId: number; firstName: string; lastName: string; email: string; phone: string; roleName: string };
export type BuildingData = { building: BuildingView | null; flats: FlatView[]; flatCount: number };
export type BuildingContact = { roleName: string; firstName: string; lastName: string; email: string; phone: string };
export type BuildingOverview = {
  name: string;
  timeZone: string;
  dueDay: number;
  graceDays: number;
  feeType?: 'FIXED' | 'PERCENT';
  feeAmount?: number;
  floorCount: number;
  flatCount: number;
  contacts: BuildingContact[];
};
