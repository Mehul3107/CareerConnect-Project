export const saveAuth = (data) => {

    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.userId);
    localStorage.setItem("role", data.role);

};

export const getRole = () => {
    return localStorage.getItem("role");
};

export const logout = () => {
    localStorage.clear();
};