export class ApiError extends Error {
  public statusCode: number;
  public details?: unknown;

  constructor(statusCode: number, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

export const notFound = (message: string) => new ApiError(404, message);
export const badRequest = (message: string, details?: unknown) => new ApiError(400, message, details);
export const internalServerError = (message: string, details?: unknown) => new ApiError(500, message, details);
