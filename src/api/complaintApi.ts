import { COMPLAINT_API_ENDPOINTS } from '../constants/apiEndpoints';
import { Complaint } from '../types/workflow.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getComplaints = () => appAxios.get<Complaint[]>(COMPLAINT_API_ENDPOINTS.COMPLAINTS);
export const submitComplaint = (category: string, description: string) =>
  appAxios.post(COMPLAINT_API_ENDPOINTS.COMPLAINTS, { category, description });
export const changeComplaintStatus = (id: number, status: string) =>
  appAxios.put(`${COMPLAINT_API_ENDPOINTS.COMPLAINTS}/${id}/status`, { status });
