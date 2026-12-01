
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
            /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i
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

function resolveColour(colour: string): string | null {
    const element = document.createElement('span');

    element.style.color = colour;

    if (!element.style.color) return null;

    element.style.position = 'absolute';
    element.style.visibility = 'hidden';

    document.body.appendChild(element);

    const resolved = getComputedStyle(element).color;

    element.remove();

    return resolved || null;
}

function renderKeyword(
    display: string,
    keyword: typeof keywordMap[string],
    backgroundColour?: string,
): React.ReactNode {
    const colour = keyword.colour
        ? resolveColour(keyword.colour) ?? 'inherit'
        : 'inherit';

    const alt = keyword.alt
        ? resolveColour(keyword.alt)
        : null;

    const background = backgroundColour
        ? resolveColour(backgroundColour)
        : null;

    const contrast = background && keyword.colour
        ? getContrastRatio(colour, background)
        : null;

    const altContrast = background && alt
        ? getContrastRatio(alt, background)
        : null;

    if (contrast === null || contrast >= 2) {
        return (
            <span style={{ color: colour }}>
                {display}
                {keyword.icon && (
                    <>
                        {' '}
                        <Icon
                            name={keyword.icon}
                            className='icon'
                            style={{
                                width: '1.1em',
                                height: '1.1em',
                                fill: colour,
                            }}
                        />
                    </>
                )}
            </span>
        );
    }

    if (alt && altContrast !== null && altContrast >= 2) {
        return (
            <span style={{ color: alt }}>
                {display}
                {keyword.icon && (
                    <>
                        {' '}
                        <Icon
                            name={keyword.icon}
                            className='icon'
                            style={{
                                width: '1.1em',
                                height: '1.1em',
                                fill: alt,
                            }}
                        />
                    </>
                )}
            </span>
        );
    }

    return (
        <span
            className='keywordTag'
            style={{
                backgroundColor: colour,
                color: getBestContrastColour(colour),
            }}
        >
            {display}
            {keyword.icon && (
                <>
                    {' '}
                    <Icon
                        name={keyword.icon}
                        className='icon'
                        style={{
                            width: '1.1em',
                            height: '1.1em',
                            fill: 'currentColor',
                        }}
                    />
                </>
            )}
        </span>
    );
}

export function parseMarkdown(
    text: string,
    backgroundColour?: string,
): React.ReactNode {
    // ^ represents a literal asterisk rather than Markdown.
    const escapedText = text.replace(/\^/g, '\uE000');

    return escapedText
        .split(/(\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__|~~[^~]+~~|`[^`]+`|{[^}]+}|\[[^\]]+\]|\([^()]+\))/g)
        .map((part, i) => {
            const restoreAsterisks = (value: string) =>
                value.replace(/\uE000/g, '*');

            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <strong key={i}>
                        {parseKeywords(
                            restoreAsterisks(part.slice(2, -2)),
                            backgroundColour,
                        )}
                    </strong>
                );
            }

            if (part.startsWith('*') && part.endsWith('*')) {
                return (
                    <em key={i}>
                        {parseKeywords(
                            restoreAsterisks(part.slice(1, -1)),
                            backgroundColour,
                        )}
                    </em>
                );
            }

            if (part.startsWith('__') && part.endsWith('__')) {
                return (
                    <u key={i}>
                        {parseKeywords(
                            restoreAsterisks(part.slice(2, -2)),
                            backgroundColour,
                        )}
                    </u>
                );
            }

            if (part.startsWith('~~') && part.endsWith('~~')) {
                return (
                    <s key={i}>
                        {parseKeywords(
                            restoreAsterisks(part.slice(2, -2)),
                            backgroundColour,
                        )}
                    </s>
                );
            }

            if (part.startsWith('(') && part.endsWith(')')) {
                return (
                    <span key={i}>
                        ({parseKeywords(
                            restoreAsterisks(part.slice(1, -1)),
                            backgroundColour,
                        )})
                    </span>
                );
            }

            return (
                <span key={i}>
                    {parseKeywords(
                        restoreAsterisks(part),
                        backgroundColour,
                    )}
                </span>
            );
        });
}

export function parseKeywords(
    text: string,
    backgroundColour?: string,
): React.ReactNode {
    const words = text.split(/(\s+)/);
    const chunks: React.ReactNode[] = [];

    const normalise = (word: string) =>
        word.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Expand aliases so they use their canonical keyword definition.
    const entries = Object.entries(keywordMap)
        .flatMap(([key, value]) =>
            [key, ...(value.aliases ?? [])].map((phrase) => ({
                key: phrase.split(/\s+/).map(normalise).join(' '),
                words: phrase.split(/\s+/).length,
                value,
            }))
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

        // Escape marker: #word prevents keyword highlighting.
        if (current.startsWith('#')) {
            chunks.push(current.slice(1));
            i++;
            continue;
        }

        let matched: typeof entries[number] | undefined;
        let matchedLength = 0;

        // Try longest phrases first.
        for (const entry of entries) {
            const length = entry.words;
            const candidateWords: string[] = [];

            let valid = true;

            for (let j = 0; j < length; j++) {
                const token = words[i + j * 2];

                if (
                    token === undefined ||
                    /^\s+$/.test(token) ||
                    token.startsWith('#')
                ) {
                    valid = false;
                    break;
                }

                // Punctuation is allowed at the end of a phrase,
                // but not between its words.
                if (
                    j < length - 1 &&
                    /[^a-zA-Z0-9]$/.test(token)
                ) {
                    valid = false;
                    break;
                }

                candidateWords.push(normalise(token));
            }

            if (!valid) continue;

            if (candidateWords.join(' ') === entry.key) {
                matched = entry;
                matchedLength = length;
                break;
            }
        }

        // Handle dice notation independently.
        if (!matched) {
            const word = normalise(current);
            const diceMatch = word.match(/d(4|6|8|10|12|20)/);

            if (diceMatch) {
                const keyword = keywordMap[diceMatch[0]];

                if (keyword) {
                    matched = {
                        key: diceMatch[0],
                        words: 1,
                        value: keyword,
                    };

                    matchedLength = 1;
                }
            }
        }

        if (!matched) {
            chunks.push(current);
            i++;
            continue;
        }

        // Reconstruct the matched phrase.
        const end = i + matchedLength * 2 - 1;
        const matchedWords = words.slice(i, end + 1);

        // Remove trailing punctuation from every matched word.
        let trailing = '';

        const display = matchedWords
            .map((word) => {
                const punctuation = word.match(/[,.!?;:)\]}]+$/);

                if (!punctuation) return word;

                trailing += punctuation[0];
                return word.slice(0, -punctuation[0].length);
            })
            .join('');

        chunks.push(
            <React.Fragment key={i}>
                {renderKeyword(display, matched.value, backgroundColour)}
                {trailing || ' '}
            </React.Fragment>
        );

        i = end + 1;
    }

    return chunks;
}
