/**
 * Represents a type that can either be of type {@link T} or undefined.
 *
 * @template T - The type parameter.
 *
 * @category Nullish
 */
export type TOrUndefined<T> = T | undefined;

/**
 * Represents a type that can either be of type {@link T} or null.
 *
 * @template T - The type that can be nullable.
 *
 * @category Nullish
 */
export type TOrNull<T> = T | null;

/**
 * Represents a type that can be {@link null} or {@link undefined}.
 *
 * @category Nullish
 */
export type Nullish = null | undefined;

/**
 * Represents an optional value that can either be of type {@link T} or {@link Nullish}.
 * @template T - The type.
 *
 * @category Nullish
 */
export type Optional<T> = T | Nullish;

/**
 * Get the optional keys of a given type.
 *
 * @template T - The type to extract optional keys from.
 * @returns The optional keys of the given type.
 *
 * @example
 * ```ts
 * type Keys = OptionalKeys<{ id: number; name?: string }>; // 'name'
 * ```
 *
 * @category Nullish
 */
export type OptionalKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? K : never;
  // eslint-disable-next-line
} extends { [_ in keyof T]: infer U }
  ? U
  : never;

/**
 * Get the required keys of a given type.
 *
 * @template T - The type to calculate the required keys for.
 * @returns A union of the required keys.
 *
 * @example
 * ```ts
 * type Keys = RequiredKeys<{ id: number; name?: string }>; // 'id'
 * ```
 *
 * @category Nullish
 */
export type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
  // eslint-disable-next-line
} extends { [_ in keyof T]: infer U }
  ? U
  : never;
