import { APIResponse, ResponseType } from "@/types/response.js";
import { Response } from "express";

const successTypes = new Set<keyof typeof ResponseType>(["SUCCESS"]);

/** * Sends a standardized API response.
 * @param res - The Express response object.
 * @param type - The type of response to send.
 * @param options - An object containing the message, data, and errors.
 * @returns The response object with the appropriate status code and JSON body.
 */
const sendResponse = <T>(
  res: Response<APIResponse<T>>,
  type: keyof typeof ResponseType,
  { message, data, errors, metadata }: Omit<APIResponse<T>, "success">
) => {
  const statusCode = ResponseType[type] || ResponseType.INTERNAL_SERVER_ERROR;

  const response: APIResponse<T> = {
    success: successTypes.has(type),
    message,
    ...(data && { data }),
    ...(errors && { errors }),
    ...(metadata && { metadata }),
  };

  res.status(statusCode).json(response);
};

export default sendResponse;
