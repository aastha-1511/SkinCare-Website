// Auth utility helpers for localStorage session management

const USERS_KEY = 'ec_users';
const SESSION_KEY = 'ec_session';
const SESSION_DURATION = 5 * 60 * 1000; // 5 minutes in ms

export const getUsers = () => {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
};

export const saveUser = (user) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const findUser = (email, password) => {
    const users = getUsers();
    return users.find(u => u.email === email && u.password === password) || null;
};

export const emailExists = (email) => {
    const users = getUsers();
    return users.some(u => u.email === email);
};

export const createSession = (user) => {
    const session = {
        user: { name: user.name, email: user.email },
        expiresAt: Date.now() + SESSION_DURATION,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
};

export const getSession = () => {
    try {
        const session = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (!session) return null;
        if (Date.now() > session.expiresAt) {
            clearSession();
            return null;
        }
        return session;
    } catch {
        return null;
    }
};

export const clearSession = () => {
    localStorage.removeItem(SESSION_KEY);
};

export const updateUserInStorage = (oldEmail, updates) => {
    const users = getUsers();
    const idx = users.findIndex(u => u.email === oldEmail);
    if (idx !== -1) {
        users[idx] = { ...users[idx], ...updates };
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    // Also update session
    const session = getSession();
    if (session) {
        const newSession = {
            ...session,
            user: { name: updates.name || session.user.name, email: updates.email || session.user.email },
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
    }
};

export const getSessionTimeLeft = () => {
    try {
        const session = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (!session) return 0;
        const remaining = session.expiresAt - Date.now();
        return remaining > 0 ? remaining : 0;
    } catch {
        return 0;
    }
};

export const extendSession = () => {
    try {
        const session = JSON.parse(localStorage.getItem(SESSION_KEY));
        if (session) {
            session.expiresAt = Date.now() + SESSION_DURATION;
            localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        }
    } catch { }
};
