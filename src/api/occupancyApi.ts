import { OCCUPANCY_API_ENDPOINTS } from '../constants/apiEndpoints';
import { OccupancyApplicationRequest, OccupancyData } from '../types/occupancy.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getOccupancy = () => appAxios.get<OccupancyData>(OCCUPANCY_API_ENDPOINTS.OCCUPANCY);
export const submitOccupancyApplication = (request: OccupancyApplicationRequest) =>
  appAxios.post(OCCUPANCY_API_ENDPOINTS.REQUESTS, request);
export const markOccupancyIdentityChecked = (requestId: number, note: string) =>
  appAxios.post(`${OCCUPANCY_API_ENDPOINTS.REQUESTS}/${requestId}/identity-check`, { verified: true, note });
export const approveOccupancyApplication = (requestId: number, moveInDate: string) =>
  appAxios.post(`${OCCUPANCY_API_ENDPOINTS.REQUESTS}/${requestId}/approve`, { moveInDate });
export const declineOccupancyApplication = (requestId: number, reason: string) =>
  appAxios.post(`${OCCUPANCY_API_ENDPOINTS.REQUESTS}/${requestId}/decline`, { reason });
export const directAssignTenant = (request: {
  flatId: number;
  tenantEmail: string;
  moveInDate: string;
  reason: string;
}) => appAxios.post(OCCUPANCY_API_ENDPOINTS.DIRECT_ASSIGN, request);
