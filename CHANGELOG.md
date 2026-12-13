# only-types

## 2.0.1

### Patch Changes

- a30a21a: Fix `DeepReadonly` breaking functions, `Date`, `Map` and `Set`, and `RemoveFunctions`/`RemoveValues` mishandling optional and nullable methods. Correct JSDoc and add examples.

## 2.0.0

### Major Changes

- 4d5b678: Fix broken types; remove `Awaited` and `InstanceType` (use the TypeScript built-ins).

  - `CssLength` (and `CssTwoLengths`/`CssFourLengths`) now accept keywords, `0` and unit values instead of only `var(--*)`.
  - `CssColorHex` is now `` `#${string}` ``; the old type accepted any string after 3 hex digits and the invalid `#var(--x)`.
  - `NotPromise<Promise<T>>` is now `never`.
  - `Unpromisify` returns the resolved value, not the promise.
  - `RemoveFunctions` / `RemoveValues` now remove keys instead of typing them `never`.
  - `ArrayElement` supports readonly arrays.
  - Removed `Awaited` and `InstanceType`, which shadowed the stronger built-ins.

## 1.0.1

### Patch Changes

- fix types

## 1.0.0

### Major Changes

- Firs release

## 0.0.2

### Patch Changes

- added unpromisify type

## 0.0.1

### Patch Changes

- init
