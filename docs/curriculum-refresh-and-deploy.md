# Refreshing Trendril curriculum safely

The curriculum content is assembled by `database/seeds/expandedCurriculum.js`. Deploying changed source files does not automatically rewrite rows already stored in a persistent database.

## Safe update path

1. Back up the production database.
2. Deploy the updated application source.
3. Run a preview first:

   ```bash
   npm run db:refresh-curriculum -- --dry-run
   ```

4. Confirm that the preview reports 400 matching lesson slugs.
5. Apply the content-only update:

   ```bash
   npm run db:refresh-curriculum
   ```

The updater changes only `title`, `summary`, `duration_minutes` and `content` for existing lesson rows, matching by stable slug. It runs in a transaction. It does not delete or recreate courses, modules, users, enrollments, progress, attempts, lesson questions or assessment questions.

## Important

**Do not run `npm run db:seed` against a live database.** The initial-install seed deletes learner activity and rebuilds curriculum tables. Use `db:refresh-curriculum` for an existing installation.

## Verification

```bash
npm run audit:curriculum-quality
npm run test:curriculum
```

Keep the database backup until the updated lesson pages and learner progress have been checked in the deployed environment.
