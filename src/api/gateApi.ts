import { GATE_API_ENDPOINTS, VISITOR_API_ENDPOINTS } from '../constants/apiEndpoints';
import { ApprovedVisitor, GateData, GuestApproval, VisitorLog } from '../types/workflow.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getGateEntries = () => appAxios.get<GateData>(GATE_API_ENDPOINTS.GATE);
export const getGuests = () => appAxios.get<GuestApproval[]>(GATE_API_ENDPOINTS.GUESTS);
export const getApprovedVisitors = () => appAxios.get<ApprovedVisitor[]>(GATE_API_ENDPOINTS.APPROVED);
export const getVisitorLogs = () => appAxios.get<VisitorLog[]>(VISITOR_API_ENDPOINTS.VISITORS);
export const recordVisitorLog = (personName: string, phone: string, checkedInAt: string, checkedOutAt: string) =>
  appAxios.post(VISITOR_API_ENDPOINTS.VISITORS, { personName, phone, checkedInAt, checkedOutAt });
export const updateVisitorLog = (id: number, personName: string, phone: string, checkedInAt: string, checkedOutAt: string) =>
  appAxios.put(`${VISITOR_API_ENDPOINTS.VISITORS}/${id}`, { personName, phone, checkedInAt, checkedOutAt });
export const approveGuest = (guestName: string, phone: string, date: string) =>
  appAxios.post(GATE_API_ENDPOINTS.GUESTS, { guestName, phone, date });
export const updateGuest = (id: number, guestName: string, phone: string, date: string) =>
  appAxios.put(`${GATE_API_ENDPOINTS.GUESTS}/${id}`, { guestName, phone, date });
export const deleteGuest = (id: number) => appAxios.delete(`${GATE_API_ENDPOINTS.GUESTS}/${id}`);
export const checkInVisitor = (flatNumber: string, name: string, kind: string, direction: string) =>
  appAxios.post(GATE_API_ENDPOINTS.CHECK_IN, { flatNumber, name, kind, direction });
export const updateGateEntry = (id: number, name: string, kind: string, direction: string) =>
  appAxios.put(`${GATE_API_ENDPOINTS.GATE}/${id}`, { name, kind, direction });
export const deleteGateEntry = (id: number) => appAxios.delete(`${GATE_API_ENDPOINTS.GATE}/${id}`);
