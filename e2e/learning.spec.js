import {test,expect} from '@playwright/test';
test('learner can sign up, enroll, finish a lesson, earn a badge and update profile',async({page})=>{
 const email=`e2e-${Date.now()}@example.com`;
 await page.goto('/signup');await page.getByLabel('Display name').fill('E2E Learner');await page.getByLabel('Email address').fill(email);await page.getByLabel('Password').fill('a-very-long-password');await page.getByRole('button',{name:/Create account/}).click();await expect(page).toHaveURL(/dashboard/);
 await page.goto('/courses');await page.getByRole('link',{name:/Enroll/}).first().click();await page.getByRole('button',{name:/Enroll in this course/}).click();await page.waitForLoadState('domcontentloaded');await page.getByRole('link',{name:/Continue learning/}).first().click();
 await expect(page.locator('.lesson-main h1')).toBeVisible();await page.getByRole('button',{name:/Mark complete/}).click();await expect(page.getByText(/Lesson completed/)).toBeVisible();
 await page.goto('/profile');await expect(page.getByText('First lesson')).toBeVisible();await expect(page.getByText('Lessons finished')).toBeVisible();await page.getByLabel('Display name').fill('E2E Builder');await page.getByRole('button',{name:'Save profile'}).click();await expect(page.getByText('E2E Builder')).toBeVisible();
 await page.locator('#avatar-file').setInputFiles('e2e/fixtures/avatar.png');await page.getByRole('button',{name:'Upload picture'}).click();await expect(page.locator('#avatar-preview img')).toBeVisible();
});
