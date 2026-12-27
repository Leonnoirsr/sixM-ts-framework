export type TuplePayload<Value> = Value extends readonly unknown[] ? Value : [];
