import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The checked-in fixtures keep the lab offline and deterministic. This command
// is intentionally idempotent; replace it with a remote fetch when desired.
const dir = join(process.cwd(), 'src', 'database', 'seed');
mkdirSync(dir, { recursive: true });
console.log(`Seed fixtures are ready at ${dir}`);
writeFileSync(join(dir, '.seeded'), new Date().toISOString());
