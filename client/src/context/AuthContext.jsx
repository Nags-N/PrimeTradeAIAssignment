import { createContext, useReducer, useEffect, useContext } from 'react';
import * as authApi from '../api/authApi';

const AuthContext = createContext();

const initialState = {
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null,
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN_START':
        case 'REGISTER_START':
            return { ...state, loading: true, error: null };
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token,
                isAuthenticated: true,
                loading: false,
                error: null,
            };
        case 'UPDATE_USER':
            return {
                ...state,
                user: action.payload,
            };
        case 'REGISTER_SUCCESS':
            // Depending on flow, register might login automatically
            return {
                ...state,
                loading: false,
                error: null,
            };
        case 'LOGIN_FAIL':
        case 'REGISTER_FAIL':
            return { ...state, loading: false, error: action.payload };
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                token: null,
                isAuthenticated: false,
                loading: false,
                error: null,
            };
        case 'CLEAR_ERROR':
            return { ...state, error: null };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Sync with localStorage
    useEffect(() => {
        if (state.token) {
            localStorage.setItem('token', state.token);
            if (state.user) localStorage.setItem('user', JSON.stringify(state.user));
        } else {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    }, [state.token, state.user]);

    const login = async (email, password) => {
        dispatch({ type: 'LOGIN_START' });
        try {
            const res = await authApi.login({ email, password });
            const userData = res.data;
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: { user: userData, token: userData.token }
            });
            return true;
        } catch (err) {
            dispatch({
                type: 'LOGIN_FAIL',
                payload: err.response?.data?.message || 'Login failed'
            });
            return false;
        }
    };

    const register = async (name, email, password) => {
        dispatch({ type: 'REGISTER_START' });
        try {
            const res = await authApi.register({ name, email, password });
            const userData = res.data;
            // Auto-login after register
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: { user: userData, token: userData.token }
            });
            return true;
        } catch (err) {
            dispatch({
                type: 'REGISTER_FAIL',
                payload: err.response?.data?.message || 'Registration failed'
            });
            return false;
        }
    };

    const updateUserData = (userData) => {
        dispatch({ type: 'UPDATE_USER', payload: userData });
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const logout = () => {
        dispatch({ type: 'LOGOUT' });
    };

    const clearError = () => {
        dispatch({ type: 'CLEAR_ERROR' });
    };

    return (
        <AuthContext.Provider value={{ ...state, login, register, logout, clearError, updateUserData }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
