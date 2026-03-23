"use strict";
const utils_request = require("../utils/request.js");
const login = (data) => {
  return utils_request.request({
    url: "/users/login",
    method: "POST",
    data
  });
};
const resetPassword = (data) => {
  return utils_request.request({
    url: "/users/reset-password",
    method: "POST",
    data
  });
};
const register = (data) => {
  return utils_request.request({
    url: "/users/register",
    method: "POST",
    data
  });
};
const getUserInfo = (userId) => {
  return utils_request.request({
    url: `/users/${userId}`,
    method: "GET"
  });
};
const getUserList = (params) => {
  return utils_request.request({
    url: "/users",
    method: "GET",
    data: params
  });
};
const getClubList = (params) => {
  return utils_request.request({
    url: "/clubs",
    method: "GET",
    data: params
  });
};
const getClubDetail = (id) => {
  return utils_request.request({
    url: `/clubs/${id}`,
    method: "GET"
  });
};
const dissolveClub = (id) => {
  return utils_request.request({
    url: `/clubs/${id}/disband`,
    method: "POST"
  });
};
const getClubMembers = (clubId, params) => {
  return utils_request.request({
    url: `/clubs/${clubId}/members`,
    method: "GET",
    data: params
  });
};
const removeClubMember = (clubId, userId) => {
  return utils_request.request({
    url: `/clubs/${clubId}/leave?userId=${userId}`,
    method: "POST"
  });
};
const applyClub = (clubId, data) => {
  return utils_request.request({
    url: `/clubs/${clubId}/apply`,
    method: "POST",
    data
  });
};
const getClubApplications = (clubId, params) => {
  return utils_request.request({
    url: `/clubs/${clubId}/applications`,
    method: "GET",
    data: params
  });
};
const approveClubApplication = (applicationId) => {
  return utils_request.request({
    url: `/clubs/applications/${applicationId}/approve`,
    method: "POST"
  });
};
const rejectClubApplication = (applicationId) => {
  return utils_request.request({
    url: `/clubs/applications/${applicationId}/reject`,
    method: "POST"
  });
};
const getActivityList = (params) => {
  return utils_request.request({
    url: "/activities",
    method: "GET",
    data: params
  });
};
const getActivityDetail = (id) => {
  return utils_request.request({
    url: `/activities/${id}`,
    method: "GET"
  });
};
const archiveActivity = (id) => {
  return utils_request.request({
    url: `/activities/${id}/archive`,
    method: "POST"
  });
};
const joinActivity = (activityId, userId) => {
  return utils_request.request({
    url: `/activities/${activityId}/signup`,
    method: "POST",
    data: { userId }
  });
};
const checkInActivity = (activityId, userId) => {
  return utils_request.request({
    url: `/activities/${activityId}/checkin`,
    method: "POST",
    data: { userId }
  });
};
const getActivityParticipants = (activityId, params) => {
  return utils_request.request({
    url: `/activities/${activityId}/registrations`,
    method: "GET",
    data: params
  });
};
const approveActivity = (activityId) => {
  return utils_request.request({
    url: `/activities/${activityId}/approve`,
    method: "POST"
  });
};
const rejectActivity = (activityId) => {
  return utils_request.request({
    url: `/activities/${activityId}/reject`,
    method: "POST"
  });
};
const getActivityStatistics = (activityId) => {
  return utils_request.request({
    url: `/activities/${activityId}/statistics`,
    method: "GET"
  });
};
const getClubStatistics = () => {
  return utils_request.request({
    url: "/clubs/statistics",
    method: "GET"
  });
};
const getActivityGlobalStatistics = () => {
  return utils_request.request({
    url: "/activities/statistics",
    method: "GET"
  });
};
const getActivityComments = (activityId) => {
  return utils_request.request({
    url: `/activities/${activityId}/comments`,
    method: "GET"
  });
};
const addActivityComment = (activityId, content) => {
  return utils_request.request({
    url: `/activities/${activityId}/comments`,
    method: "POST",
    data: { content }
  });
};
const checkCanComment = (activityId) => {
  return utils_request.request({
    url: `/activities/${activityId}/can-comment`,
    method: "GET"
  });
};
const getUserActivities = (userId) => {
  return utils_request.request({
    url: `/users/${userId}/activities`,
    method: "GET"
  });
};
const getUserClubs = (userId) => {
  return utils_request.request({
    url: `/users/${userId}/clubs`,
    method: "GET"
  });
};
exports.addActivityComment = addActivityComment;
exports.applyClub = applyClub;
exports.approveActivity = approveActivity;
exports.approveClubApplication = approveClubApplication;
exports.archiveActivity = archiveActivity;
exports.checkCanComment = checkCanComment;
exports.checkInActivity = checkInActivity;
exports.dissolveClub = dissolveClub;
exports.getActivityComments = getActivityComments;
exports.getActivityDetail = getActivityDetail;
exports.getActivityGlobalStatistics = getActivityGlobalStatistics;
exports.getActivityList = getActivityList;
exports.getActivityParticipants = getActivityParticipants;
exports.getActivityStatistics = getActivityStatistics;
exports.getClubApplications = getClubApplications;
exports.getClubDetail = getClubDetail;
exports.getClubList = getClubList;
exports.getClubMembers = getClubMembers;
exports.getClubStatistics = getClubStatistics;
exports.getUserActivities = getUserActivities;
exports.getUserClubs = getUserClubs;
exports.getUserInfo = getUserInfo;
exports.getUserList = getUserList;
exports.joinActivity = joinActivity;
exports.login = login;
exports.register = register;
exports.rejectActivity = rejectActivity;
exports.rejectClubApplication = rejectClubApplication;
exports.removeClubMember = removeClubMember;
exports.resetPassword = resetPassword;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/index.js.map
