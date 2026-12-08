import React from 'react';
import { describe, expect, it, mock } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';

// Replace the icon component with a predictable test element.
mock.module('../src/assets/icons/icons', () => ({
    default: ({ name }: { name?: string }) =>
        React.createElement('i', {
            'data-icon': name ?? 'icon',
        }),
}));

Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
        createElement: () => ({
            style: {
                set color(_: string) {},
            },
        }),
    },
});

const { parseMarkdown, parseKeywords } = await import('../src/utils');

const render = (value: React.ReactNode) =>
    renderToStaticMarkup(React.createElement(React.Fragment, null, value));

const textContent = (html: string) =>
    html
        .replace(/<[^>]*>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#x27;/g, "'");

const iconCount = (html: string) =>
    (html.match(/data-icon=/g) ?? []).length;

// Acid is a known keyword in the project's keyword map.
const keyword = 'acid';

describe('parseKeywords', () => {
    describe('basic input', () => {
        it('handles empty input', () => {
            expect(render(parseKeywords(''))).toBe('');
        });

        it('preserves ordinary text without keywords', () => {
            const input = 'A sentence with ordinary words.';
            const html = render(parseKeywords(input));

            expect(textContent(html)).toBe(input);
            expect(iconCount(html)).toBe(0);
        });

        it('preserves whitespace in ordinary text', () => {
            const input = 'Two  spaces\nand a new line.';
            expect(textContent(render(parseKeywords(input)))).toBe(input);
        });
    });

    describe('keyword matching', () => {
        it('recognises keywords', () => {
            const html = render(parseKeywords(keyword));

            expect(textContent(html)).toBe(keyword);
            expect(iconCount(html)).toBeGreaterThan(0);
        });

        it('matches keywords case-insensitively', () => {
            const input = 'ACID';
            const html = render(parseKeywords(input));

            expect(textContent(html)).toBe(input);
            expect(iconCount(html)).toBeGreaterThan(0);
        });

        it('recognises keywords surrounded by punctuation', () => {
            const input = `( ${keyword} ), ${keyword}.`;
            const html = render(parseKeywords(input));

            expect(textContent(html)).toBe(input);
            expect(iconCount(html)).toBe(2);
        });

        it('matches keywords independently in a sentence', () => {
            const input = `${keyword} and ${keyword}`;
            const html = render(parseKeywords(input));

            expect(textContent(html)).toBe(input);
            expect(iconCount(html)).toBe(2);
        });
    });

    describe('icon spacing', () => {
        it('does not add spaces to the text content', () => {
            const input = `${keyword}, ${keyword}.`;
            const html = render(parseKeywords(input));

            expect(textContent(html)).toBe(input);
        });

        it('places an icon next to its keyword without an intervening space', () => {
            const html = render(parseKeywords(keyword));

            expect(html).toMatch(
                new RegExp(`${keyword}<i\\b[^>]*data-icon=`),
            );
        });

        it('does not separate punctuation from its keyword with an icon', () => {
            const html = render(parseKeywords(`${keyword},`));

            expect(html).toMatch(
                new RegExp(`${keyword},?<i\\b[^>]*data-icon=|<i\\b[^>]*data-icon=[^>]*><\\/i>${keyword},`),
            );
            expect(textContent(html)).toBe(`${keyword},`);
        });

        it('keeps a word-like gap between ordinary words and an icon', () => {
            const html = render(parseKeywords(`before ${keyword} after`));

            expect(textContent(html)).toBe(`before ${keyword} after`);
            expect(iconCount(html)).toBe(1);
        });
    });

    describe('escape marker', () => {
        it('prevents a prefixed keyword from being matched', () => {
            const html = render(parseKeywords(`#${keyword}`));

            expect(iconCount(html)).toBe(0);
        });

        it('only escapes the immediately following word', () => {
            const input = `#${keyword} ${keyword}`;
            const html = render(parseKeywords(input));

            expect(iconCount(html)).toBe(1);
        });

        it('removes unrelated hashes', () => {
            const input = '#heading';
            expect(textContent(render(parseKeywords(input)))).toBe('heading');
        });
    });
});

describe('parseMarkdown', () => {
    describe('basic input', () => {
        it('handles empty input', () => {
            expect(render(parseMarkdown(''))).toBe('');
        });

        it('preserves ordinary text', () => {
            const input = 'A sentence with ordinary words.';
            expect(textContent(render(parseMarkdown(input)))).toBe(input);
        });

        it('preserves punctuation', () => {
            const input = 'Hello, world! (Testing.)';
            expect(textContent(render(parseMarkdown(input)))).toBe(input);
        });
    });

    describe('formatting', () => {
        it('renders bold text', () => {
            const html = render(parseMarkdown('**bold**'));
            expect(html).toContain('<strong>bold</strong>');
        });

        it('renders italic text', () => {
            const html = render(parseMarkdown('*italic*'));
            expect(html).toContain('<em>italic</em>');
        });

        it('renders underlined text', () => {
            const html = render(parseMarkdown('__underlined__'));
            expect(html).toContain('<u>underlined</u>');
        });

        it('renders strikethrough text', () => {
            const html = render(parseMarkdown('~~removed~~'));
            expect(html).toContain('<s>removed</s>');
        });

        it('preserves literal asterisks escaped with a caret', () => {
            expect(textContent(render(parseMarkdown('A^*B')))).toBe('A**B');
        });

        it('allows a literal asterisk inside bold text', () => {
            const html = render(parseMarkdown('*A^B*'));

            expect(html).toContain('<em>');
            expect(textContent(html)).toBe('A*B');
        });
    });

    describe('keyword integration', () => {
        it('recognises keywords inside formatted text', () => {
            const html = render(parseMarkdown(`**${keyword}**`));

            expect(html).toContain('<strong>');
            expect(textContent(html)).toBe(keyword);
            expect(iconCount(html)).toBeGreaterThan(0);
        });

        it('preserves punctuation around formatted keywords', () => {
            const input = `(${keyword}),`;
            const html = render(parseMarkdown(input));

            expect(textContent(html)).toBe(input);
        });
    });

    describe('caret replacement', () => {
        it('converts a caret to a literal asterisk', () => {
            expect(textContent(render(parseMarkdown('2^3')))).toBe('2*3');
        });

        it('does not interpret the replacement asterisk as formatting', () => {
            const html = render(parseMarkdown('^A*'));

            expect(textContent(html)).toBe('*A*');
            expect(html).not.toContain('<em>');
            expect(html).not.toContain('<strong>');
        });
    });
});
