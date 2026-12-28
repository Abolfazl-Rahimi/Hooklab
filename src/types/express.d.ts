declare global {
  namespace Express {
    interface Request {
      user?: UserInstance;
    }
  }
}

export {};
