import { z } from 'zod';
export const validate = (schema) => (req, res, next) => {
  try {
    const validatedData = schema.parse(req.body);
    req.body = validatedData;
    next();
  } catch (err) {
    if (err instanceof z.ZodError) {
      const flattened = z.flattenError(err);
      return res.status(400).json({
        status: 'error',
        errors: flattened,
      });
    }

    return res.status(500).json({
      status: 'error',
      message: 'Internal Server Error',
    });
  }
};
export const validateParams = (schema) => (req, res, next) => {
  try {
    const validatedData = schema.parse(req.params);
    req.params = validatedData;
    next();
  } catch (err) {
    if (err instanceof z.ZodError) {
      const flattened = z.flattenError(err);
      return res.status(400).json({
        status: 'error',
        errors: flattened,
      });
    }

    return res.status(500).json({
      status: 'error',
      message: 'Internal Server Error',
    });
  }
};
