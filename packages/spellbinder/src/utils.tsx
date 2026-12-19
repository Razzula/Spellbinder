
import React from 'react';

import { keywordMap } from './data/markdown';
import Icon from './assets/icons/icons';

function getContrastRatio(foreground: string, background: string): number | null {
    const toRgb = (colour: string): [number, number, number] | null => {
        const hex = colour.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);

        if (hex) {
            let value = hex[1];

            if (value.length === 3) {
                value = value.split('').map((char) => char + char).join('');
            }

            return [
                parseInt(value.slice(0, 2), 16),
                parseInt(value.slice(2, 4), 16),
                parseInt(value.slice(4, 6), 16),
            ];
        }

        const rgb = colour.match(
            /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i,
        );

        if (rgb) {
            return [
                Number(rgb[1]),
                Number(rgb[2]),
                Number(rgb[3]),
            ];
        }

        return null;
    };

    const luminance = (colour: string): number | null => {
        const rgb = toRgb(colour);
        if (!rgb) return null;

        const channels = rgb.map((value) => {
            const channel = value / 255;

            return channel <= 0.04045
                ? channel / 12.92
                : Math.pow((channel + 0.055) / 1.055, 2.4);
        });

        return (
            0.2126 * channels[0] +
            0.7152 * channels[1] +
            0.0722 * channels[2]
        );
    };

    const foregroundLuminance = luminance(foreground);
    const backgroundLuminance = luminance(background);

    if (foregroundLuminance === null || backgroundLuminance === null) {
        return null;
    }

    const lighter = Math.max(foregroundLuminance, backgroundLuminance);
    const darker = Math.min(foregroundLuminance, backgroundLuminance);

    return (lighter + 0.05) / (darker + 0.05);
}

function getBestContrastColour(background: string): string {
    const whiteContrast = getContrastRatio('#ffffff', background) ?? 0;
    const blackContrast = getContrastRatio('#000000', background) ?? 0;

    return whiteContrast >= blackContrast ? '#ffffff' : '#000000';
}

function resolveColour(
    colour: string,
    parent?: HTMLElement | null,
): string | null {
    if (
        !parent ||
        typeof document === 'undefined' ||
        typeof document.createElement !== 'function' ||
        typeof getComputedStyle !== 'function' ||
        typeof parent.appendChild !== 'function'
    ) {
        return colour;
    }

    const element = document.createElement('span');

    element.style.position = 'absolute';
    element.style.visibility = 'hidden';
    element.style.color = colour;

    try {
        parent.appendChild(element);

        return getComputedStyle(element).color || null;
    } catch {
        return null;
    } finally {
        if (element.parentNode === parent) {
            parent.removeChild(element);
        }
    }
}

function renderKeyword(
    display: string,
    keyword: typeof keywordMap[string],
    backgroundColour?: string,
    followingCharacter = '',
    parent?: HTMLElement | null,
): React.ReactNode {
    const colour = keyword.colour
        ? resolveColour(keyword.colour, parent) ?? 'inherit'
        : 'inherit';

    const alt = keyword.alt
        ? resolveColour(keyword.alt, parent)
        : null;

    const background = resolveColour(
        backgroundColour ?? 'var(--backgroundColour)',
        parent,
    );

    const contrast = background && keyword.colour
        ? getContrastRatio(colour, background)
        : null;

    const altContrast = background && alt
        ? getContrastRatio(alt, background)
        : null;

    console.log(display, colour, contrast);

    const renderIcon = (iconColour: string) =>
        keyword.icon ? (
            <Icon
                name={keyword.icon}
                className='icon'
                style={{
                    width: '1.1em',
                    height: '1.1em',
                    fill: iconColour,
                    margin: /^[a-zA-Z0-9_\(]$/.test(followingCharacter)
                        ? '0 0.2rem 0 0'
                        : '0 0 0 0.1rem',
                    padding: 0,
                    verticalAlign: 'middle',
                }}
            />
        ) : null;

    if (contrast !== null && contrast <= 1.1) {
        // artifical background
        return (
            <span
                className='keywordTag'
                style={{
                    backgroundColor: '#ffffff',
                    color: colour,
                    display: 'inline-flex',
                    alignItems: 'center',
                }}
            >
                {display}
                {renderIcon(colour)}
            </span>
        );
    }

    if (contrast === null || contrast >= 1.7) {
        return (
            <span style={{ color: colour, display: 'inline-flex', alignItems: 'center', }}>
                {display}
                {renderIcon(colour)}
            </span>
        );
    }

    if (alt && altContrast !== null && altContrast >= 2) {
        return (
            <span style={{ color: alt, display: 'inline-flex', alignItems: 'center', }}>
                {display}
                {renderIcon(alt)}
            </span>
        );
    }

    return (
        <span
            className='keywordTag'
            style={{
                backgroundColor: colour,
                color: getBestContrastColour(colour),
                display: 'inline-flex', alignItems: 'center',
            }}
        >
            {display}
            {renderIcon('currentColor')}
        </span>
    );
}

export function parseMarkdown(
    text: string,
    backgroundColour?: string,
    parent?: HTMLElement | null,
): React.ReactNode {
    if (!text) return null;

    // Protect every caret so its replacement cannot become Markdown.
    const escapedText = text.replace(/\^/g, '\uE000');

    const restoreAsterisks = (value: string) =>
        value
            .replace(/\uE000/g, '*')
            .replace(/--/g, '—');

    return escapedText
        .split(/(\\|\/|\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__|~~[^~]+~~|`[^`]+`|\([^()]+\))/g)
        .map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <strong key={i}>
                        {parseMarkdown(
                            restoreAsterisks(part.slice(2, -2)),
                            backgroundColour,
                            parent,
                        )}
                    </strong>
                );
            }

            if (part.startsWith('*') && part.endsWith('*')) {
                return (
                    <em key={i}>
                        {parseMarkdown(
                            restoreAsterisks(part.slice(1, -1)),
                            backgroundColour,
                            parent,
                        )}
                    </em>
                );
            }

            if (part.startsWith('__') && part.endsWith('__')) {
                return (
                    <u key={i}>
                        {parseMarkdown(
                            restoreAsterisks(part.slice(2, -2)),
                            backgroundColour,
                            parent,
                        )}
                    </u>
                );
            }

            if (part.startsWith('~~') && part.endsWith('~~')) {
                return (
                    <s key={i}>
                        {parseMarkdown(
                            restoreAsterisks(part.slice(2, -2)),
                            backgroundColour,
                            parent,
                        )}
                    </s>
                );
            }

            if (part.startsWith('(') && part.endsWith(')')) {
                return (
                    <span key={i}>
                        ({parseMarkdown(
                            restoreAsterisks(part.slice(1, -1)),
                            backgroundColour,
                            parent,
                        )})
                    </span>
                );
            }

            return (
                <span key={i}>
                    {parseKeywords(
                        restoreAsterisks(part),
                        backgroundColour,
                        parent,
                    )}
                </span>
            );
        });
}

export function parseKeywords(
    text: string,
    backgroundColour?: string,
    parent?: HTMLElement | null,
): React.ReactNode {
    if (!text) return null;

    const words = text.split(/(\s+)/);
    const chunks: React.ReactNode[] = [];

    const normalise = (word: string) =>
        word.toLowerCase().replace(/[^a-z0-9]/g, '');

    const entries = Object.entries(keywordMap)
        .flatMap(([key, value]) =>
            [key, ...(value.aliases ?? [])].map((phrase) => ({
                key: phrase.split(/\s+/).map(normalise).join(' '),
                words: phrase.split(/\s+/).length,
                value,
            })),
        )
        .sort((a, b) => b.words - a.words);

    let i = 0;

    while (i < words.length) {
        const current = words[i];

        if (/^\s+$/.test(current)) {
            chunks.push(current);
            i++;
            continue;
        }

        // A leading # prevents keyword matching and is removed.
        if (current.startsWith('#')) {
            chunks.push(current.slice(1));
            i++;
            continue;
        }

        let matched: typeof entries[number] | undefined;
        let matchedEnd = i;

        // Try the longest keyword phrases first.
        for (const entry of entries) {
            const candidateWords: string[] = [];
            let end = i;
            let valid = true;

            for (let j = 0; j < entry.words; j++) {
                const tokenIndex = i + j * 2;
                const token = words[tokenIndex];

                if (
                    token === undefined ||
                    /^\s+$/.test(token) ||
                    token.startsWith('#')
                ) {
                    valid = false;
                    break;
                }

                if (
                    j < entry.words - 1 &&
                    /[^a-zA-Z0-9]$/.test(token)
                ) {
                    valid = false;
                    break;
                }

                candidateWords.push(normalise(token));
                end = tokenIndex;
            }

            if (
                valid &&
                candidateWords.join(' ') === entry.key
            ) {
                matched = entry;
                matchedEnd = end;
                break;
            }
        }

        // Handle dice notation independently.
        if (!matched) {
            const diceMatch = normalise(current).match(
                /d(4|6|8|10|12|20)/,
            );

            if (diceMatch) {
                const keyword = keywordMap[diceMatch[0]];

                if (keyword) {
                    matched = {
                        key: diceMatch[0],
                        words: 1,
                        value: keyword,
                    };

                    matchedEnd = i;
                }
            }
        }

        if (!matched) {
            chunks.push(current);
            i++;
            continue;
        }

        const display = words.slice(i, matchedEnd + 1).join('');

        // Keep trailing punctuation outside the keyword styling
        // and place it after the icon.
        const punctuation = display.match(/([.,!?;:…'"”’)\]}]+)$/)?.[0] ?? '';
        const keywordDisplay = punctuation
            ? display.slice(0, -punctuation.length)
            : display;

        chunks.push(
            <React.Fragment key={i}>
                {renderKeyword(
                    keywordDisplay,
                    matched.value,
                    backgroundColour,
                    words[matchedEnd + 1]?.[0] ?? punctuation[0] ?? '',
                    parent,
                )}
                {punctuation}
            </React.Fragment>,
        );

        i = matchedEnd + 1;
    }

    return chunks;
}

