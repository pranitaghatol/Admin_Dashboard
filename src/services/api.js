import {
  dashboardData,
  usersData,
  productsData,
  settingsData,
  profileData,
  ordersData,
} from "../data/dummyData";

const delay = (ms = 500) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Dashoard api
const getDashboard = async () => {
  await delay();
  return dashboardData;
};

// User api
const getUsers = async () => {
  await delay();
  return usersData.items;
};

// Product api
const getProducts = async () => {
  await delay();
  return productsData;
};

// Order api
const getOrders = async () => {
  await delay();
  return ordersData;
};

// Setting api
const getSettings = async () => {
  await delay();
  return settingsData;
};

// Profile api
const getProfile = async () => {
  await delay();
  return profileData;
};

export const api = {
  getDashboard,
  getUsers,
  getProducts,
  getOrders,
  getSettings,
  getProfile,
};

// import {
//   dashboardData,
//   usersData,
//   productsData,
//   settingsData,
//   profileData,
//   ordersData,
// } from "../data/dummyData";

// const delay = (ms = 500) => {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// };

// // Dashoard api
// const getDashboard = async () => {
//   await delay();
//   return dashboardData;
// };

// // User api
// const getUsers = async () => {
//   await delay();
//   return usersData.items;
// };

// // Product api
// const getProducts = async () => {
//   await delay();
//   return productsData;
// };

// // Order api
// const getOrders = async () => {
//   await delay();
//   return ordersData;
// };

// // Setting api
// const getSettings = async () => {
//   await delay();
//   return settingsData;
// };

// // Profile api
// const getProfile = async () => {
//   await delay();
//   return profileData;
// };

// export const api = {
//   getDashboard,
//   getUsers,
//   getProducts,
//   getOrders,
//   getSettings,
//   getProfile,
// };
