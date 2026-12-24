import { EMAIL_LOG_API_ENDPOINTS } from '../constants/apiEndpoints';
import { EmailNotice } from '../types/workflow.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getEmailLog = () => appAxios.get<EmailNotice[]>(EMAIL_LOG_API_ENDPOINTS.EMAIL_LOG);
