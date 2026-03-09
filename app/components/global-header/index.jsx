import { useEffect, useState } from 'react';

const RELEASE_URL = 'https://github.com/JetBrains/kotlin/releases/tag/v1.6.20';

export function SiteHeader() {
    const [GlobalHeader, setGlobalHeader] = useState(null);

    useEffect(() => {
        let mounted = true;

        Promise.all([
            import('@jetbrains/kotlin-web-site-ui/dist/header.js'),
            import('@jetbrains/kotlin-web-site-ui/dist/header.css'),
        ]).then(([headerModule]) => {
            if (mounted) {
                setGlobalHeader(() => headerModule.default);
            }
        });

        return () => {
            mounted = false;
        };
    }, []);

    if (!GlobalHeader) {
        return <div style={{ minHeight: '56px', background: '#27282c' }} />;
    }

    return (
        <GlobalHeader
            productWebUrl={RELEASE_URL}
            hasSearch={false}
            dropdownTheme="dark"
        />
    );
}
