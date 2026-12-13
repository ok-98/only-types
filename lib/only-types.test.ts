// Type-level regression tests. Checked by `tsc -p tsconfig.build.json` (part of `pnpm build`);
// excluded from the published .d.ts by vite-plugin-dts.
import type {
  ArrayElement,
  CssColorHex,
  CssLength,
  CssTwoLengths,
  DeepReadonly,
  NotPromise,
  PrimitiveNullish,
  RemoveFunctions,
  RemoveValues,
  Unpromisify,
} from './only-types.ts';

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

export type Tests = [
  Expect<Equal<NotPromise<Promise<number>>, never>>,
  Expect<Equal<NotPromise<number>, number>>,
  Expect<Equal<ReturnType<Unpromisify<() => Promise<1>>>, 1>>,
  Expect<Equal<RemoveFunctions<{ x: number; f(): void }>, { x: number }>>,
  Expect<Equal<RemoveValues<{ x: number; f(): void }>, { f(): void }>>,
  Expect<Equal<ArrayElement<string[]>, string>>,
  Expect<Equal<ArrayElement<readonly string[]>, string>>,
  Expect<Equal<PrimitiveNullish, number | string | boolean | bigint | symbol | null | undefined>>,
  // DeepReadonly leaves functions and built-ins usable
  Expect<Equal<DeepReadonly<() => number>, () => number>>,
  Expect<Equal<DeepReadonly<{ f: () => 1 }>, { readonly f: () => 1 }>>,
  Expect<Equal<DeepReadonly<Date>, Date>>,
  Expect<Equal<DeepReadonly<Map<string, { a: 1 }>>, ReadonlyMap<string, { readonly a: 1 }>>>,
  Expect<Equal<DeepReadonly<Set<{ a: 1 }>>, ReadonlySet<{ readonly a: 1 }>>>,
  Expect<Equal<DeepReadonly<[1, { a: 2 }]>, readonly [1, { readonly a: 2 }]>>,
  Expect<Equal<DeepReadonly<{ u?: { x: number } }>, { readonly u?: { readonly x: number } }>>,
  // optional and nullable methods count as functions; other properties are untouched
  Expect<Equal<keyof RemoveFunctions<{ a: number; f?: () => void; g: (() => void) | null }>, 'a'>>,
  Expect<Equal<keyof RemoveValues<{ a: number; f?: () => void; g: (() => void) | null }>, 'f' | 'g'>>,
  Expect<Equal<keyof RemoveFunctions<{ n: null; u?: undefined; y: any; m: string | (() => void) }>, 'n' | 'u' | 'y' | 'm'>>,
  Expect<Equal<keyof RemoveValues<{ n: null; u?: undefined; m: string | (() => void) }>, never>>,
];

export const cssLengthOk: Array<CssLength<'px'>> = ['auto', 'inherit', 0, '10px'];
export const twoLengthsOk: CssTwoLengths<'px'> = '1px 2px';
export const hexOk: CssColorHex[] = ['#fff', '#ffffff80'];
// @ts-expect-error wrong unit
export const cssLengthBad: CssLength<'px'> = '10em';
// @ts-expect-error missing #
export const hexBad: CssColorHex = 'fff';
