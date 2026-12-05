
import { describe, expect, test } from 'vitest'
import qre from '../../src/qre';


describe('Expression interpolation', () => {
    test('Mismatching flags', () => {
        expect(() => { let abc = qre`@ignore-case; "abc"`; qre`${abc}`; }).toThrow();
        expect(() => { let abc = qre`"abc"`; qre`@ignore-case; ${abc}`; }).toThrow();
        expect(() => { let abc = qre`@legacy; "abc"`; qre`${abc}`; }).toThrow();
        expect(() => { let abc = qre`"abc"`; qre`@legacy; ${abc}`; }).toThrow();
        expect(() => { let abc = qre`@ignore-case @legacy; "abc"`; qre`@legacy; ${abc}`; }).toThrow();
        expect(() => { let abc = qre`@ignore-case; "abc"`; qre`@ignore-case @legacy; ${abc}`; }).toThrow();
    });
});
