import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || 'EN';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    // Simple translation helper
    const t = (key) => {
        const translations = {
            EN: {
                dashboard: 'Dashboard',
                tasks: 'Tasks',
                welcome: 'Welcome back',
                metrics: 'System metrics and recent activity overview.',
                total_tasks: 'Total Tasks',
                active_projects: 'Active Projects',
                system_status: 'System Status',
                recent_activity: 'Recent Activity',
                profile: 'Profile',
                settings: 'Settings',
                logout: 'Logout'
            },
            ES: {
                dashboard: 'Tablero',
                tasks: 'Tareas',
                welcome: 'Bienvenido de nuevo',
                metrics: 'Métricas del sistema y resumen de actividad reciente.',
                total_tasks: 'Tareas Totales',
                active_projects: 'Proyectos Activos',
                system_status: 'Estado del Sistema',
                recent_activity: 'Actividad Reciente',
                profile: 'Perfil',
                settings: 'Ajustes',
                logout: 'Cerrar Sesión'
            },
            FR: {
                dashboard: 'Tableau de bord',
                tasks: 'Tâches',
                welcome: 'Bon retour',
                metrics: 'Mesures du système et aperçu des activités récentes.',
                total_tasks: 'Total des tâches',
                active_projects: 'Projets actifs',
                system_status: 'État du système',
                recent_activity: 'Activité récente',
                profile: 'Profil',
                settings: 'Paramètres',
                logout: 'Déconnexion'
            },
            DE: {
                dashboard: 'Dashboard',
                tasks: 'Aufgaben',
                welcome: 'Willkommen zurück',
                metrics: 'Systemmetriken und Übersicht der letzten Aktivitäten.',
                total_tasks: 'Gesamtanzahl Aufgaben',
                active_projects: 'Aktive Projekte',
                system_status: 'Systemstatus',
                recent_activity: 'Letzte Aktivität',
                profile: 'Profil',
                settings: 'Einstellungen',
                logout: 'Abmelden'
            }
        };

        return translations[language]?.[key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
