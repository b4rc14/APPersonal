import type { Request } from 'express';

export const LOCAL_USER_ID = 'local-user';

export function getCurrentUserId(_req: Request): string {
  return LOCAL_USER_ID;
}
