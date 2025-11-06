const baseUrl = "http://localhost:80/api";
console.log("Base URL:", baseUrl);
export const API_ROUTES = {
    login: baseUrl + "/auth/login",
    register: baseUrl + "/auth/register",
    createDevice:  baseUrl + "/devices",
    getAllDevices:  baseUrl + "/devices",
    mydevices : baseUrl + "/devices/my-devices",
    assignDeviceToUser: (deviceId, userId) => baseUrl + `/devices/${deviceId}/assign/${userId}`,
    deleteDevice: (deviceId) => baseUrl + `/devices/${deviceId}`,
    updateDevice: (deviceId) => baseUrl + `/devices/${deviceId}`,
    getDeviceById: (deviceId) => baseUrl + `/devices/${deviceId}`,
    getDevicesByUserId: (userId) => baseUrl + `/devices/user/${userId}`,
    createUser: baseUrl + "/users",
    getAllUsers: baseUrl + "/users",
    getUserById: (userId) => baseUrl + `/users/${userId}`,
    deleteUser: (userId) => baseUrl + `/users/${userId}`,


}