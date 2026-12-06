import { describe, expect, test } from 'vitest'
import qre from '../../src/qre';


describe('Lazy parsing policy', () => {
    test('Defers parsing until called and reuses the parsed expression', () => {
        const lazyExpression = qre.lazy`unknown-keyword`;

        expect(lazyExpression).toBeTypeOf('function');
        expect(() => lazyExpression()).toThrow();

        const validExpression = qre.lazy`"abc"`;
        const parsed = validExpression();
        expect(parsed.test('abc')).toBe(true);
        expect(validExpression()).toBe(parsed);
    });

    test('Resolves nested lazy expressions only when the outer expression is called', () => {
        const invalidInner = qre.lazy`unknown-keyword`;
        const inner = qre.lazy`${invalidInner}`;
        const outer = qre.lazy`"prefix", ${inner}, "suffix"`;

        expect(() => outer()).toThrow();

        const piece = qre.lazy`"abc"`;
        const nested = qre.lazy`${piece}`;
        const complete = qre.lazy`"start", ${nested}, "end"`;
        const parsed = complete();

        expect(parsed.test('startabcend')).toBe(true);
        expect(complete()).toBe(parsed);
        expect(nested()).toBe(nested());
    });

    test('Interpolates a lazy expression into an eagerly parsed expression', () => {
        const part = qre.lazy`"abc"`;
        const parsed = qre`"prefix", ${part}`;

        expect(parsed.test('prefixabc')).toBe(true);
    });
});
