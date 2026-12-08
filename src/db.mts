import { dataContract } from '@prisma/composer-prisma-cloud/orm';
import contractJson from './prisma/contract.json' with { type: 'json' };
import type { Contract } from './prisma/contract.js';

/** The app's data contract, wrapped for the framework's `postgres` dependency. */
export const orm = dataContract<Contract>(contractJson);
