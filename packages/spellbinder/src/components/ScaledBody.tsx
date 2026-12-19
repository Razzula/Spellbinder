import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react';

// How far the footnote may shrink before the description starts shrinking too.
const FOOTNOTE_MIN_SCALE = 0.8;
const MIN_SCALE = 0.1;

interface Body {
    wrapper: HTMLDivElement;
    inner: HTMLDivElement;
    shrinksFirst: boolean;
}

const BodiesContext = createContext<Set<Body> | null>(null);

// Height an element takes up in its parent, including margins (which may be negative)
const outerHeight = (el: HTMLElement) => {
    const { marginTop, marginBottom } = getComputedStyle(el);
    return el.offsetHeight + parseFloat(marginTop) + parseFloat(marginBottom);
};

// Visible height of a body at a given scale. Text is re-wrapped at the wider
// pre-scale width, so the line count changes with the scale.
const visualHeight = (body: Body, scale: number) => {
    body.inner.style.width = `${100 / scale}%`;
    return body.inner.offsetHeight * scale;
};

const totalHeight = (bodies: Body[], scale: number) =>
    bodies.reduce((sum, body) => sum + visualHeight(body, scale), 0);

// Largest scale (up to 1) for which fits() holds
const largestFit = (fits: (scale: number) => boolean) => {
    if (fits(1)) return 1;

    let low = MIN_SCALE;
    let high = 1;
    for (let i = 0; i < 12; i++) {
        const mid = (low + high) / 2;
        if (fits(mid)) low = mid;
        else high = mid;
    }
    return low;
};

export function ScaledContent({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [registry] = useState(() => new Set<Body>());

    const layout = () => {
        const container = containerRef.current;
        if (!container) return;

        const bodies = [...registry];
        const primary = bodies.filter((body) => !body.shrinksFirst);
        const secondary = bodies.filter((body) => body.shrinksFirst);

        // Everything that isn't scaled text (details, padding, negative margins) is
        // measured with the bodies collapsed; what remains is the budget for text.
        bodies.forEach((body) => { body.wrapper.style.height = '0px'; });
        const budget = container.clientHeight - Array.from(container.children)
            .reduce((sum, el) => sum + outerHeight(el as HTMLElement), 0);

        // 1. Footnote shrinks first
        let primaryScale = 1;
        let secondaryScale = largestFit(
            (s) => totalHeight(primary, 1) + totalHeight(secondary, s) <= budget,
        );

        // 2. Footnote is at its floor, so the description shrinks too
        if (secondaryScale < FOOTNOTE_MIN_SCALE) {
            secondaryScale = FOOTNOTE_MIN_SCALE;
            primaryScale = largestFit(
                (s) => totalHeight(primary, s) + totalHeight(secondary, secondaryScale) <= budget,
            );

            // 3. Still not enough: share the shrink equally, never shrinking the description more
            if (primaryScale < secondaryScale) {
                primaryScale = secondaryScale = largestFit(
                    (s) => totalHeight(primary, s) + totalHeight(secondary, s) <= budget,
                );
            }
        }

        const heights = new Map<Body, number>();
        const apply = (group: Body[], scale: number) => group.forEach((body) => {
            heights.set(body, visualHeight(body, scale));
            body.inner.style.transform = `scale(${scale})`;
        });
        apply(primary, primaryScale);
        apply(secondary, secondaryScale);

        // Spare height goes to the description so the details stay pinned above the footnote
        const spare = Math.max(0, budget - [...heights.values()].reduce((a, b) => a + b, 0));
        heights.forEach((height, body) => {
            body.wrapper.style.height = `${height + (body === primary[0] ? spare : 0)}px`;
        });
    };

    // Children register in their own layout effects, which run before this one
    useLayoutEffect(layout);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const observer = new ResizeObserver(layout);
        observer.observe(container);
        document.fonts?.addEventListener('loadingdone', layout);

        return () => {
            observer.disconnect();
            document.fonts?.removeEventListener('loadingdone', layout);
        };
    }, []);

    return (
        <BodiesContext.Provider value={registry}>
            <div ref={containerRef} className={className}>
                {children}
            </div>
        </BodiesContext.Provider>
    );
}

function ScaledBody({
    children,
    className = '',
    shrinksFirst = false,
}: {
    children: React.ReactNode;
    className?: string;
    shrinksFirst?: boolean;
}) {
    const registry = useContext(BodiesContext);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const wrapper = wrapperRef.current;
        const inner = innerRef.current;
        if (!registry || !wrapper || !inner) return;

        const body = { wrapper, inner, shrinksFirst };
        registry.add(body);

        return () => { registry.delete(body); };
    }, [registry, shrinksFirst]);

    return (
        <div ref={wrapperRef} className={`scaledBody ${className}`}>
            <div ref={innerRef} style={{ transformOrigin: 'top left' }}>
                {children}
            </div>
        </div>
    );
}

export default ScaledBody;
