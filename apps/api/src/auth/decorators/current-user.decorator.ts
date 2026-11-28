import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { SessionUser } from '@nexora/types';

export const CurrentUser = createParamDecorator(
  (data: keyof SessionUser | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as SessionUser;

    return data ? user?.[data] : user;
  },
);
