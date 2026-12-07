
import axios, { AxiosError, type AxiosInstance } from "axios";

import { env } from "../../config/env.js";
import { ApiError } from "../../utils/api-error.js";

class GoalApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: env.GOAL_API_BASE_URL,
      timeout: 15000,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    this.client.interceptors.request.use((config) => {
      if (!env.GOAL_API_KEY) {
        throw new ApiError(
          500,
          "Goal API key is not configured"
        );
      }

      config.headers.Authorization =
        `Bearer ${env.GOAL_API_KEY}`;

      return config;
    });
  }

  async get<T>(
    endpoint: string,
    params?: Record<string, unknown>
  ): Promise<T | null> {
    try {
      const response = await this.client.get(endpoint, {
        params,
      });

      if (response.status === 204) {
        return null;
      }

      const payload = response.data;

      if (payload?.success === false) {
        throw new ApiError(
          502,
          "Goal API returned an unsuccessful response"
        );
      }

      return payload?.data ?? null;

    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;

        if (axiosError.response?.status === 401) {
          throw new ApiError(
            502,
            "Goal API authentication failed. Check your API key."
          );
        }

        if (axiosError.response?.status === 429) {
          throw new ApiError(
            503,
            "Goal API rate limit exceeded. Try again later."
          );
        }

        if (axiosError.response?.status === 404) {
          throw new ApiError(
            404,
            "Requested football resource was not found"
          );
        }

        if (axiosError.response?.status) {
          throw new ApiError(
            502,
            "Football data provider returned an error"
          );
        }

        throw new ApiError(
          503,
          "Unable to connect to football data provider"
        );
      }

      throw error;
    }
  }
}

export const goalApiClient = new GoalApiClient();
