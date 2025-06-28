import { NextFunction, Request, RequestHandler, Response } from 'express';

/**
 * A utility function to handle asynchronous request handlers in Express.
 * It catches any errors thrown in the handler and passes them to the next middleware.
 *
 * @param fn - The request handler function to wrap.
 * @returns A new request handler that catches errors.
 */
const requestHandler =
  (fn: RequestHandler): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

export default requestHandler;
