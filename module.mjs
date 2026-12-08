import { appRoot } from '@prisma/composer';
import { postgres } from '@prisma/composer-prisma-cloud/orm';
import service from './dist/service.mjs';
import { orm } from './dist/db.mjs';

export default appRoot('juicy-lemon-armadillo', ({ provision }) => {
  const db = provision(
    postgres({ name: 'db', contract: orm, config: './prisma.config.ts' }),
  );
  provision(service, { deps: { db } });
});
