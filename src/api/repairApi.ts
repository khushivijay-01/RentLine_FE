import { REPAIR_API_ENDPOINTS } from '../constants/apiEndpoints';
import { Repair } from '../types/workflow.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getRepairs = () => appAxios.get<Repair[]>(REPAIR_API_ENDPOINTS.REPAIRS);
export const assignRepair = (id: number, workerName: string, phone: string, scheduledAt: string) =>
  appAxios.post(`${REPAIR_API_ENDPOINTS.REPAIRS}/${id}/assign`, { workerName, phone, scheduledAt });
export const updateRepairStatus = (id: number, status: string) =>
  appAxios.put(`${REPAIR_API_ENDPOINTS.REPAIRS}/${id}`, { status });
export const confirmRepair = (id: number) => appAxios.post(`${REPAIR_API_ENDPOINTS.REPAIRS}/${id}/confirm`);
export const disputeRepair = (id: number) => appAxios.post(`${REPAIR_API_ENDPOINTS.REPAIRS}/${id}/dispute`);
export const deleteRepair = (id: number) => appAxios.delete(`${REPAIR_API_ENDPOINTS.REPAIRS}/${id}`);
