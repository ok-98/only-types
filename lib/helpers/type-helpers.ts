import { type Primitive } from './primitive-helpers.ts';

/**
 * Represents a nested object with a specified child key.
 * @template T - The type of the object.
 * @template ChildKey - The type of the child key.
 *
 * @example
 * ```ts
 * const menu: Nested<{ label: string }> = {
 *   label: 'File',
 *   children: [{ label: 'Open' }],
 * };
 * ```
 *
 * @category General
 */
export type Nested<T, ChildKey extends string = 'children'> = T & {
  [key in ChildKey]?: Array<Nested<T, ChildKey>> | Set<Nested<T, ChildKey>>;
};

/**
 * Makes all properties of a type mutable by removing the readonly modifier.
 *
 * Shallow: nested objects keep their `readonly` modifiers.
 *
 * @template T - The type to make mutable.
 *
 * @example
 * ```ts
 * const point: Mutable<Readonly<{ x: number }>> = { x: 1 };
 * point.x = 2;
 * ```
 *
 * @category General
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Type helper that prettifies the properties of a given type.
 *
 * Shallow: nested intersections are not flattened.
 *
 * @template T - The type to prettify.
 *
 * @example
 * ```ts
 * type User = Prettify<{ id: number } & { name: string }>;
 * // editor shows { id: number; name: string }
 * ```
 *
 * @category General
 */
export type Prettify<T> = {
  [P in keyof T]: T[P];
};

/**
 * Extracts the key type from a record type.
 * @template R - The record type.
 * @returns The keys of the record type.
 *
 * @category General
 */
export type RecordKey<R> = R extends Record<infer Key, unknown> ? Key : never;

/**
 * Extracts the value type from a record type.
 * @template R - The record type.
 * @returns The value type of the record.
 *
 * @category General
 */
export type RecordValue<R> =
  R extends Record<keyof any, infer Value> ? Value : never;

/**
 * Represents a key-value pair in a record.
 *
 * Keys and values are not paired: the result is `[all keys, all values]`.
 *
 * @template R - The type of the record.
 *
 * @example
 * ```ts
 * type Entry = RecordKeyValue<{ a: number; b: string }>; // ['a' | 'b', number | string]
 * ```
 *
 * @category General
 */
export type RecordKeyValue<R> = [RecordKey<R>, RecordValue<R>];

/**
 * Represents a type that can either be a {@link Promise}<{@link T}> or a value of type {@link T}.
 *
 * @typeParam T - The type of the value.
 *
 * @category General
 */
export type PromiseOrAwaited<T> = Promise<T> | T;

/**
 * Represents a type that makes all properties of an object and its nested properties readonly.
 *
 * Functions, `Date` and `RegExp` are left as they are. `Map` and `Set` become
 * `ReadonlyMap` and `ReadonlySet`.
 *
 * @template T - The type of the object to make readonly.
 *
 * @example
 * ```ts
 * type State = DeepReadonly<{ user: { tags: string[] }; save: () => void }>;
 * declare const state: State;
 * state.save();
 * // @ts-expect-error nested array is readonly
 * state.user.tags.push('admin');
 * ```
 *
 * @category General
 */
export type DeepReadonly<T> = T extends
  | Primitive
  | null
  | undefined
  | Date
  | RegExp
  | ((...args: any[]) => any)
  ? T
  : T extends ReadonlyMap<infer K, infer V>
    ? ReadonlyMap<K, DeepReadonly<V>>
    : T extends ReadonlySet<infer E>
      ? ReadonlySet<DeepReadonly<E>>
      : { readonly [P in keyof T]: DeepReadonly<T[P]> };

/**
 * Exclude the promise type from the given type.
 * If the type is a promise, it returns `never`, otherwise it returns the original type.
 *
 * @typeParam T - The type to exclude the promise from.
 * @returns The type without the promise.
 *
 * @category General
 */
export type NotPromise<T> = T extends Promise<any> ? never : T;

/** Strips `null`/`undefined`, so optional methods still count as functions. */
type Defined<V> = [NonNullable<V>] extends [never] ? V : NonNullable<V>;

/**
 * Keeps only the function-valued properties of an object type.
 *
 * Despite the name, this removes the values and keeps the functions.
 *
 * @template R - The object type.
 *
 * @example
 * ```ts
 * type Methods = RemoveValues<{ id: number; save(): void }>; // { save(): void }
 * ```
 *
 * @category General
 */
export type RemoveValues<R> = {
  [K in keyof R as Defined<R[K]> extends (...args: any[]) => any ? K : never]: R[K];
};

/**
 * Removes all functions from the values of an object type.
 * @template T - The object type.
 *
 * @example
 * ```ts
 * type Data = RemoveFunctions<{ id: number; save(): void }>; // { id: number }
 * ```
 *
 * @category General
 */
export type RemoveFunctions<T> = {
  [K in keyof T as Defined<T[K]> extends (...args: any[]) => any ? never : K]: T[K];
};
