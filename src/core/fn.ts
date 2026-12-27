/** A function that compiles to a plain Luau call, without an implicit `self`. */
export type Fn<Args extends unknown[] = [], Result = void> = (
  this: void,
  ...args: Args
) => Result;
