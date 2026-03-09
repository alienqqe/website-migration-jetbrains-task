import { useEffect, useState } from 'react';
import { ThemeProvider } from '@rescui/ui-contexts';

export function SiteFooter() {
    const [GlobalFooter, setGlobalFooter] = useState(null);

    useEffect(() => {
        let mounted = true;

        Promise.all([
            import('@jetbrains/kotlin-web-site-ui/dist/footer.js'),
            import('@jetbrains/kotlin-web-site-ui/dist/footer.css'),
        ]).then(([footerModule]) => {
            if (mounted) {
                setGlobalFooter(() => footerModule.default);
            }
        });

        return () => {
            mounted = false;
        };
    }, []);

    if (!GlobalFooter) {
        return <div style={{ minHeight: '140px', background: '#27282c' }} />;
    }

    return (
        <ThemeProvider theme="dark">
            <GlobalFooter />
        </ThemeProvider>
    );
}
