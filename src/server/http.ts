export interface HttpOptions {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  redirect?: "same-origin" | "follow" | "manual";
}

export interface HttpResponse {
  status: number;
  body: string | null;
  headers: Record<string, string>;
}

export function request(input: string | HttpOptions): Promise<HttpResponse> {
  return new Promise((
    resolve: (this: void, value: HttpResponse) => void,
    reject: (this: void, error: Error) => void,
  ) => {
    const callback = (
      status: number,
      body: string | null,
      headers: Record<string, string>,
      err?: string,
    ) => {
      if (err) {
        reject(new Error(err));
        return;
      }

      resolve({ status, body, headers });
    };

    if (typeof input === "string") {
      http.request(input, callback);
      return;
    }

    http.request(input, callback);
  });
}
