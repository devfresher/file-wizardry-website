import express, { type ErrorRequestHandler } from 'express';
import { UploadError } from 'express-file-wizardry';

const app = express();

const onError: ErrorRequestHandler = (error, _req, res, next) => {
  if (!(error instanceof UploadError)) return next(error);
  res.status(error.status).json({
    error: error.message,
    code: error.errorCode,
    field: error.field,
  });
};

// After your routes
app.use(onError);
