
import { describe, expect, test } from 'vitest'
import qre from '../../src/qre';


describe('Flags', () => {
    test('Flags at the beginning of the expression', () => {
        expect(qre`@global, @ignore-case; "abc"`).toStrictEqual(/abc/gisu);
        expect(qre`; @indices @sticky; "abc"`).toStrictEqual(/abc/dsyu);
        expect(qre`@legacy; "abc"`).toStrictEqual(/abc/s);
        expect(() => qre`@legacy @unicode; "abc"`).toThrow(/cannot mix/);
    });

    test('Flags are rejected after the expression begins', () => {
        expect(() => qre`"abc" @global`).toThrow(/beginning of the expression/);
        expect(() => qre`"abc", @sticky`).toThrow(/beginning of the expression/);
        expect(() => qre`@unknown "abc"`).toThrow();
        expect(() => qre`@globaldigit`).toThrow();
    });

    test('Cached parsing policy', () => {
        expect(qre.cached`@global; "abc"`).toStrictEqual(/abc/gsu);
    });
});
