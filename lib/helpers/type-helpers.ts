/**
 * Represents a nested object with a specified child key.
 * @template T - The type of the object.
 * @template ChildKey - The type of the child key.
 *
 * @category General
 */
export type Nested<T, ChildKey extends string = 'children'> = T & {
  [key in ChildKey]?: Array<Nested<T, ChildKey>> | Set<Nested<T, ChildKey>>;
};

/**
 * Makes all properties of a type mutable by removing the readonly modifier.
 * @template T - The type to make mutable.
 *
 * @category General
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Type helper that prettifies the properties of a given type.
 * @template T - The type to prettify.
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
 * @template R - The type of the record.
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
 * @template T - The type of the object to make readonly.
 *
 * @category General
 */
export type DeepReadonly<T> = Readonly<{
  [K in keyof T]: T[K] extends number | string | symbol
    ? Readonly<T[K]>
    : T[K] extends Array<infer A>
      ? Readonly<Array<DeepReadonly<A>>>
      : DeepReadonly<T[K]>;
}>;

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

/**
 * Keeps only the function-valued properties of an object type.
 * @template R - The object type.
 *
 * @category General
 */
export type RemoveValues<R> = {
  [K in keyof R as R[K] extends (...args: any[]) => any ? K : never]: R[K];
};

/**
 * Removes all functions from the values of an object type.
 * @template T - The object type.
 *
 * @category General
 */
export type RemoveFunctions<T> = {
  [K in keyof T as T[K] extends (...args: any[]) => any ? never : K]: T[K];
};
