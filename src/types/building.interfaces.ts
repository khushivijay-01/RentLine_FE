export type BuildingRequest = {
  name: string;
  timeZone: string;
  dueDay: number;
  graceDays: number;
  feeType: 'FIXED' | 'PERCENT';
  feeAmount: number;
};

export type BuildingView = BuildingRequest & { id: number; createdAt: string; modifiedAt: string };
export type FlatRequest = { floor: string; number: string; monthlyRent: number };
export type FlatView = FlatRequest & { id: number; createdAt: string; modifiedAt: string };
export type BuildingStaffView = { userId: number; firstName: string; lastName: string; email: string; phone: string; roleName: string };
export type BuildingData = { building: BuildingView | null; flats: FlatView[]; flatCount: number };
