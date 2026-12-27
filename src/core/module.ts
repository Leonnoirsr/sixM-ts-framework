import { Fn } from "./fn";

export interface ResourceModule {
  name: string;
  start: Fn;
  stop?: Fn;
}
