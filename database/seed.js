import {db} from '../server/src/config/db.js';
import {achievements} from './seeds/curriculum.js';

// Render executes this after migrations on every build. Never reset learner data.
try {
  const courseCount = Number((await db('courses').count({n:'id'}).first()).n);
  if (!courseCount) {
    throw new Error('No courses exist. Run database migrations before seeding.');
  }

  let inserted = 0;
  for (const [key,name,description,rule_type,threshold,track_slug] of achievements) {
    if (await db('achievements').where({key}).first()) continue;
    await db('achievements').insert({
      key,name,description,icon:key,rule_type,threshold,track_slug:track_slug||null
    });
    inserted++;
  }

  console.log(`Safe seed complete. Existing ${courseCount} courses and learner data were preserved; added ${inserted} missing achievements.`);
} catch (error) {
  console.error(error);
  process.exitCode=1;
} finally {
  await db.destroy();
}
