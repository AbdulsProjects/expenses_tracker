import { createInertiaApp, router } from '@inertiajs/react';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

router.on('error', (e) => alert(Object.entries(e.detail.errors).reduce((result, error, index) => `${result}${index ? '\n' : ''}${error[0]}: ${error[1]}`, '')));

void createInertiaApp({
    title: (title) => (title ? `${title} | ${appName}` : appName),
    progress: {
        color: '#4B5563',
    },
});
