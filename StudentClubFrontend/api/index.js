import request from '@/utils/request.js'

export const login = (data) => {
  return request({
    url: '/users/login',
    method: 'POST',
    data
  })
}

export const resetPassword = (data) => {
  return request({
    url: '/users/reset-password',
    method: 'POST',
    data
  })
}

export const register = (data) => {
  return request({
    url: '/users/register',
    method: 'POST',
    data
  })
}

export const uploadImage = (filePath) => {
  return request({
    url: '/upload/image',
    method: 'POST',
    filePath
  })
}

export const getUserInfo = (userId) => {
  return request({
    url: `/users/${userId}`,
    method: 'GET'
  })
}

export const getUserList = (params) => {
  return request({
    url: '/users',
    method: 'GET',
    data: params
  })
}

export const getClubList = (params) => {
  return request({
    url: '/clubs',
    method: 'GET',
    data: params
  })
}

export const getClubDetail = (id) => {
  return request({
    url: `/clubs/${id}`,
    method: 'GET'
  })
}

export const createClub = (data) => {
  return request({
    url: '/clubs',
    method: 'POST',
    data
  })
}

export const updateClub = (id, data) => {
  return request({
    url: `/clubs/${id}`,
    method: 'PUT',
    data
  })
}

export const dissolveClub = (id) => {
  return request({
    url: `/clubs/${id}/disband`,
    method: 'POST'
  })
}

export const getClubMembers = (clubId, params) => {
  return request({
    url: `/clubs/${clubId}/members`,
    method: 'GET',
    data: params
  })
}

export const addClubMember = (clubId, userId) => {
  return request({
    url: `/clubs/${clubId}/join`,
    method: 'POST',
    data: { userId }
  })
}

export const removeClubMember = (clubId, userId) => {
  return request({
    url: `/clubs/${clubId}/leave?userId=${userId}`,
    method: 'POST'
  })
}

export const applyClub = (clubId, data) => {
  return request({
    url: `/clubs/${clubId}/apply`,
    method: 'POST',
    data
  })
}

export const getClubApplications = (clubId, params) => {
  return request({
    url: `/clubs/${clubId}/applications`,
    method: 'GET',
    data: params
  })
}

export const approveClubApplication = (applicationId) => {
  return request({
    url: `/clubs/applications/${applicationId}/approve`,
    method: 'POST'
  })
}

export const rejectClubApplication = (applicationId) => {
  return request({
    url: `/clubs/applications/${applicationId}/reject`,
    method: 'POST'
  })
}

export const getActivityList = (params) => {
  return request({
    url: '/activities',
    method: 'GET',
    data: params
  })
}

export const getActivityDetail = (id) => {
  return request({
    url: `/activities/${id}`,
    method: 'GET'
  })
}

export const createActivity = (data) => {
  return request({
    url: '/activities',
    method: 'POST',
    data
  })
}

export const updateActivity = (id, data) => {
  return request({
    url: `/activities/${id}`,
    method: 'PUT',
    data
  })
}

export const archiveActivity = (id) => {
  return request({
    url: `/activities/${id}/archive`,
    method: 'POST'
  })
}

export const joinActivity = (activityId, userId) => {
  return request({
    url: `/activities/${activityId}/signup`,
    method: 'POST',
    data: { userId }
  })
}

export const checkInActivity = (activityId, userId) => {
  return request({
    url: `/activities/${activityId}/checkin`,
    method: 'POST',
    data: { userId }
  })
}

export const getActivityParticipants = (activityId, params) => {
  return request({
    url: `/activities/${activityId}/registrations`,
    method: 'GET',
    data: params
  })
}

export const approveActivity = (activityId) => {
  return request({
    url: `/activities/${activityId}/approve`,
    method: 'POST'
  })
}

export const rejectActivity = (activityId) => {
  return request({
    url: `/activities/${activityId}/reject`,
    method: 'POST'
  })
}

export const getActivityStatistics = (activityId) => {
  return request({
    url: `/activities/${activityId}/statistics`,
    method: 'GET'
  })
}

export const getClubStatistics = () => {
  return request({
    url: '/clubs/statistics',
    method: 'GET'
  })
}

export const getActivityGlobalStatistics = () => {
  return request({
    url: '/activities/statistics',
    method: 'GET'
  })
}

export const getActivityComments = (activityId) => {
  return request({
    url: `/activities/${activityId}/comments`,
    method: 'GET'
  })
}

export const addActivityComment = (activityId, content) => {
  return request({
    url: `/activities/${activityId}/comments`,
    method: 'POST',
    data: { content }
  })
}

export const checkCanComment = (activityId) => {
  return request({
    url: `/activities/${activityId}/can-comment`,
    method: 'GET'
  })
}

export const getUserActivities = (userId) => {
  return request({
    url: `/users/${userId}/activities`,
    method: 'GET'
  })
}

export const getUserClubs = (userId) => {
  return request({
    url: `/users/${userId}/clubs`,
    method: 'GET'
  })
}