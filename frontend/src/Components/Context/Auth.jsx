import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // LocalStorage se user data lo
    const userInfo = JSON.parse(localStorage.getItem("userInfoLms"));

    const [user, setUser] = useState(userInfo);

    // Login function
    const login = (userData) => {
        localStorage.setItem("userInfoLms", JSON.stringify(userData));
        setUser(userData);
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem("userInfoLms");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};