import { createContext, useContext, useState } from 'react';
import { roles, alerts as initialAlerts } from '../data/mockData';

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
    const [currentRole, setCurrentRole] = useState('superAdmin');
    const [userProfile, setUserProfile] = useState({
        name: 'Sanjog',
        email: 'sanjog@infrapulse.city',
        joinDate: 'September 2024',
        bio: 'Overseeing infrastructure intelligence and city-wide risk mitigation.',
        location: 'Central Command Center, NY'
    });
    const [alerts, setAlerts] = useState(initialAlerts);

    const role = roles[currentRole];

    const switchRole = (roleId) => {
        if (roles[roleId]) setCurrentRole(roleId);
    };

    const login = (userData) => {
        setUserProfile({
            name: userData.name || 'New User',
            email: userData.email,
            joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
            bio: 'Dedicated infrastructure specialist ready to optimize city performance.',
            location: 'Remote Operations'
        });
        if (userData.role) setCurrentRole(userData.role);
    };

    const logout = () => {
        // Reset to default Demo User (Sanjog)
        setUserProfile({
            name: 'Sanjog',
            email: 'sanjog@infrapulse.city',
            joinDate: 'September 2024',
            bio: 'Overseeing infrastructure intelligence and city-wide risk mitigation.',
            location: 'Central Command Center, NY'
        });
        setCurrentRole('superAdmin');
    };

    const resolveAlert = (alertId) => {
        setAlerts(prev => prev.map(a =>
            a.id === alertId ? { ...a, status: 'Resolved' } : a
        ));
    };

    // Filter assets by role access
    const filterAssetsByRole = (assets) => {
        if (currentRole === 'superAdmin') return assets;
        if (currentRole === 'zoneOfficer') {
            return assets.filter(a => role.zones.includes(a.zone));
        }
        if (currentRole === 'fieldInspector') {
            return assets.filter(a => a.assignedTo === role.assignedTo);
        }
        return assets;
    };

    const filterAlertsByRole = (alertsList) => {
        const listToFilter = alertsList || alerts;
        if (currentRole === 'superAdmin') return listToFilter;
        if (currentRole === 'zoneOfficer') {
            return listToFilter.filter(a => role.zones.includes(a.zone));
        }
        if (currentRole === 'fieldInspector') {
            // Show only Zone A alerts
            return listToFilter.filter(a => a.zone === 'Zone A');
        }
        return listToFilter;
    };

    return (
        <RoleContext.Provider value={{ currentRole, role, userProfile, alerts, switchRole, login, logout, resolveAlert, filterAssetsByRole, filterAlertsByRole }}>
            {children}
        </RoleContext.Provider>
    );
}

export const useRole = () => {
    const ctx = useContext(RoleContext);
    if (!ctx) throw new Error('useRole must be used inside RoleProvider');
    return ctx;
};
