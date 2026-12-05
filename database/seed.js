import {db} from '../server/src/config/db.js';
import {achievements} from './seeds/curriculum.js';

// Render runs this command during every backend build. Seeding must therefore
// be safe to repeat: never wipe learner accounts, enrollments, progress or lessons.
try {
  const courseCount = Number((await db('courses').count({n:'id'}).first()).n);
  if (!courseCount) {
    throw new Error('No courses exist. Run database migrations before seeding.');
  }

  let inserted = 0;
  for (const [key,name,description,rule_type,threshold,track_slug] of achievements) {
    const exists = await db('achievements').where({key}).first();
    if (exists) continue;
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
