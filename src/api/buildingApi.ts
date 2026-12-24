import { BUILDING_API_ENDPOINTS } from '../constants/apiEndpoints';
import { BuildingData, BuildingOverview, BuildingRequest, BuildingStaffView, FlatRequest } from '../types/building.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export type BuildingFilters = { search: string; createdFrom: string; createdTo: string; sort: string };

export const getBuildingData = (filters: BuildingFilters) =>
  appAxios.get<BuildingData>(BUILDING_API_ENDPOINTS.BUILDING, { params: filters });
export const createBuilding = (request: BuildingRequest) => appAxios.post(BUILDING_API_ENDPOINTS.BUILDING, request);
export const updateBuilding = (id: number, request: BuildingRequest) => appAxios.put(`${BUILDING_API_ENDPOINTS.BUILDING}/${id}`, request);
export const deleteBuilding = (id: number) => appAxios.delete(`${BUILDING_API_ENDPOINTS.BUILDING}/${id}`);
export const createFlat = (request: FlatRequest) => appAxios.post(BUILDING_API_ENDPOINTS.FLATS, request);
export const updateFlat = (id: number, request: FlatRequest) => appAxios.put(`${BUILDING_API_ENDPOINTS.FLATS}/${id}`, request);
export const deleteFlat = (id: number) => appAxios.delete(`${BUILDING_API_ENDPOINTS.FLATS}/${id}`);
export const getBuildingStaff = () => appAxios.get<BuildingStaffView[]>(BUILDING_API_ENDPOINTS.STAFF);
export const getBuildingOverview = () => appAxios.get<BuildingOverview | null>(BUILDING_API_ENDPOINTS.OVERVIEW);
export const assignBuildingStaff = (email: string) => appAxios.post(BUILDING_API_ENDPOINTS.STAFF, { email });
export const removeBuildingStaff = (userId: number) => appAxios.delete(`${BUILDING_API_ENDPOINTS.STAFF}/${userId}`);
