import { asArray } from "../core/array";

type DbCallback<T> = (this: void, result: T | null, error?: string) => void;
type Resolve<T> = (this: void, value: T) => void;
type Reject = (this: void, error: Error) => void;

function settle<T>(resolve: Resolve<T>, reject: Reject): DbCallback<T> {
  return (result, error) => {
    if (error) {
      reject(new Error(error));
      return;
    }

    resolve(result as T);
  };
}

function one<T>(sql: string, values?: DbValues): Promise<T | null> {
  return new Promise((resolve: Resolve<T | null>, reject: Reject) => {
    if (values === undefined) {
      db.one<T>(sql, settle(resolve, reject));
      return;
    }

    db.one<T>(sql, values, settle(resolve, reject));
  });
}

function all<T>(sql: string, values?: DbValues): Promise<T[]> {
  return new Promise((resolve: Resolve<T[]>, reject: Reject) => {
    const callback: DbCallback<T[]> = (result, error) => {
      if (error) {
        reject(new Error(error));
        return;
      }

      resolve(asArray<T>(result));
    };

    if (values === undefined) {
      db.all<T>(sql, callback);
      return;
    }

    db.all<T>(sql, values, callback);
  });
}

function scalar<T>(sql: string, values?: DbValues): Promise<T | null> {
  return new Promise((resolve: Resolve<T | null>, reject: Reject) => {
    if (values === undefined) {
      db.scalar<T>(sql, settle(resolve, reject));
      return;
    }

    db.scalar<T>(sql, values, settle(resolve, reject));
  });
}

function run(sql: string, values?: DbValues): Promise<void> {
  return new Promise((resolve: Resolve<void>, reject: Reject) => {
    const callback: DbCallback<unknown> = (_result, error) => {
      if (error) {
        reject(new Error(error));
        return;
      }

      resolve();
    };

    if (values === undefined) {
      db.run(sql, callback);
      return;
    }

    db.run(sql, values, callback);
  });
}

function insert(sql: string, values?: DbValues): Promise<number> {
  return new Promise((resolve: Resolve<number>, reject: Reject) => {
    const callback: DbCallback<number> = (result, error) => {
      if (error) {
        reject(new Error(error));
        return;
      }

      resolve(result ?? 0);
    };

    if (values === undefined) {
      db.insert(sql, callback);
      return;
    }

    db.insert(sql, values, callback);
  });
}

export const query = {
  one,
  all,
  scalar,
  run,
  insert,
};
