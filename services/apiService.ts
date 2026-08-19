

import { NotFoundError, ServerError, NetworkError, apiErrorHandler } from "../utils/errorHandler";



export async function fetchIpDetails (query: string = ''): Promise<any | null> {
  const isDomain = /[a-zA-Z]/.test(query);
  let param = '';
  if (query) {
    param = isDomain
      ? `&domain=${query}`
      : `&ipAddress=${query}`;
  }
  const API_KEY = "at_sorkhZDB3jg9Y0gm2LSmfNVSTvZv6";
  const BASE_URL = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}${param}`;
  
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      apiErrorHandler(response);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    if (error instanceof NotFoundError) {
      console.error(`Not Found: ${error.message}`);
    } else if (error instanceof ServerError) {
      console.error(`Server Error: ${error.message}`);
    } else if (error instanceof NetworkError) {
      console.error(`Network Error: ${error.message}`);
    } else if (error instanceof Error) {
      console.error(`Unexpected Error: ${error.message}`);
    }

    return null;

  } finally {
    console.log("Request Completed");
  }
}
