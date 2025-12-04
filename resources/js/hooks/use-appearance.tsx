import { useCallback, useEffect, useState } from 'react';

export type Appearance = 'light' | 'dark' | 'system';

const prefersDark = () => false; // permanently disable dark detection

const setCookie = (name: string, value: string, days = 365) => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const applyTheme = (_appearance: Appearance) => {
    // Always enforce light theme
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
};

const mediaQuery = () => null; // no-op; we don't react to system changes

const handleSystemThemeChange = () => {
    applyTheme('light');
};

export function initializeTheme() {
    // Persist and apply light theme only
    try {
        localStorage.setItem('appearance', 'light');
        document.cookie = `appearance=light;path=/;SameSite=Lax`;
    } catch {}
    applyTheme('light');
}

export function useAppearance() {
    const [appearance, setAppearance] = useState<Appearance>('light');

    const updateAppearance = useCallback((_mode: Appearance) => {
        // Force light regardless of requested mode
        setAppearance('light');
        try {
            localStorage.setItem('appearance', 'light');
            setCookie('appearance', 'light');
        } catch {}
        applyTheme('light');
    }, []);

    useEffect(() => {
        updateAppearance('light');
        return () => {};
    }, [updateAppearance]);

    return { appearance, updateAppearance } as const;
}
