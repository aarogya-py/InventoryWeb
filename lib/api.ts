const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

type ApiOptions = RequestInit & {
  isFormData?: boolean;
};

export  const api = async (endpoint: string, options?: ApiOptions) => {
  const { isFormData, headers, ...rest } = options || {};

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: isFormData
      ? headers // don't set content-type for FormData
      : {
          "Content-Type": "application/json",
          ...headers,
        },
    ...rest,
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "API request failed");
  }

  return res.json();
};
export default api;