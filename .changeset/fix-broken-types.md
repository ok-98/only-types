---
'only-types': major
---

Fix broken types; remove `Awaited` and `InstanceType` (use the TypeScript built-ins).

- `CssLength` (and `CssTwoLengths`/`CssFourLengths`) now accept keywords, `0` and unit values instead of only `var(--*)`.
- `CssColorHex` is now `` `#${string}` ``; the old type accepted any string after 3 hex digits and the invalid `#var(--x)`.
- `NotPromise<Promise<T>>` is now `never`.
- `Unpromisify` returns the resolved value, not the promise.
- `RemoveFunctions` / `RemoveValues` now remove keys instead of typing them `never`.
- `ArrayElement` supports readonly arrays.
- Removed `Awaited` and `InstanceType`, which shadowed the stronger built-ins.
