import {test,expect} from '@playwright/test';
test('learner can sign up, enroll, finish a lesson, earn a badge and update profile',async({page})=>{
 const email=`e2e-${Date.now()}@example.com`;
 await page.goto('/signup');await page.getByLabel('Display name').fill('E2E Learner');await page.getByLabel('Email address').fill(email);await page.getByLabel('Password').fill('a-very-long-password');await page.getByRole('button',{name:/Create account/}).click();await expect(page).toHaveURL(/dashboard/);
 const coursesResponse=await page.request.get('/api/v1/courses');
 console.log('E2E courses API status:',coursesResponse.status());
 console.log('E2E courses API response:',(await coursesResponse.text()).slice(0,2500));
 await page.goto('/courses');
 console.log('E2E courses page:',(await page.locator('body').innerText()).slice(0,1800));
 await expect(page.getByRole('heading',{name:'Choose what to build.'})).toBeVisible();
 await expect(page.getByRole('link',{name:/Enroll/}).first()).toBeVisible();
 await page.getByRole('link',{name:/Enroll/}).first().click();await page.getByRole('button',{name:/Enroll in this course/}).click();await page.waitForLoadState('domcontentloaded');await page.getByRole('link',{name:/Continue learning/}).first().click();
 await expect(page.locator('.lesson-main h1')).toBeVisible();await page.getByRole('button',{name:/Mark complete/}).click();await expect(page.getByText(/Lesson completed/)).toBeVisible();
 await page.goto('/profile');await expect(page.getByText('First lesson')).toBeVisible();await expect(page.getByText('Lessons finished')).toBeVisible();await page.getByLabel('Display name').fill('E2E Builder');await page.getByRole('button',{name:'Save profile'}).click();await expect(page.getByText('E2E Builder')).toBeVisible();
 await page.locator('#avatar-file').setInputFiles('e2e/fixtures/avatar.png');await page.getByRole('button',{name:'Upload picture'}).click();await expect(page.locator('#avatar-preview img')).toBeVisible();
});
