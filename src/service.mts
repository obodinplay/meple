import { compute } from '@prisma/composer-prisma-cloud';
import { postgres } from '@prisma/composer-prisma-cloud/orm';
import nodeBuild from '@prisma/composer/node';
import { orm } from './db.mjs';

export default compute({
  name: 'web',
  deps: { db: postgres(orm) },
  build: nodeBuild({
    module: import.meta.url,
    // tsc builds the whole dist/ tree (server, service, db, contract.json);
    // copy it verbatim and let deploy stage the external packages.
    dir: '../dist',
    entry: './server.mjs',
    dependencies: 'external',
  }),
});
