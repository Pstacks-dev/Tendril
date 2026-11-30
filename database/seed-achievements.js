import { db } from '../server/src/config/db.js';
import { achievements } from './seeds/curriculum.js';

try {
  for (const [key, name, description, rule_type, threshold, track_slug] of achievements) {
    const existing = await db('achievements').where({ key }).first();
    if (!existing) {
      await db('achievements').insert({
        key, name, description, icon: key, rule_type, threshold,
        track_slug: track_slug || null
      });
    }
  }
  console.log(`Ensured ${achievements.length} achievement definitions.`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await db.destroy();
}
