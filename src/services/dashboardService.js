import api, { unwrap } from './api'
import { getTodayRange } from '../utils/dateHelpers'

export const getDashboardStats = () =>
  api.get('/dashboard/stats', { params: getTodayRange() }).then(unwrap)
