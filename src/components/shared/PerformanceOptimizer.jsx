import { useEffect } from 'react';

// Preserve each image's source and the page's explicit loading choices. Never
// call decode() here: it forces lazy images to load before they are needed.
export default function PerformanceOptimizer() {
    useEffect(() => {
        const prepare = (root) => {
            if (!(root instanceof Element)) return;
            const images = root.matches('img') ? [root] : root.querySelectorAll('img');
            images.forEach((image) => {
                if (!image.hasAttribute('loading')) image.loading = 'lazy';
                if (!image.hasAttribute('decoding')) image.decoding = 'async';
            });
        };
        const observer = new MutationObserver((records) => {
            for (const record of records) record.addedNodes.forEach(prepare);
        });
        observer.observe(document.body, { childList: true, subtree: true });
        prepare(document.body);
        // No universal GPU layers, perspective or smooth-scroll overrides.
        // A background helper must not change every element's rendering rules.
        return () => observer.disconnect();
    }, []);

    return null;
}