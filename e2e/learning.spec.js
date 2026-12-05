import {test,expect} from '@playwright/test';
test('learner can sign up, enroll, finish a lesson, earn a badge and update profile',async({page})=>{
 const email=`e2e-${Date.now()}@example.com`;
 page.on('console',msg=>console.log('BROWSER CONSOLE',msg.type(),msg.text()));
 page.on('pageerror',err=>console.log('BROWSER PAGEERROR',err.message));
 page.on('requestfailed',req=>console.log('BROWSER REQUESTFAILED',req.url(),req.failure()?.errorText));
 page.on('response',res=>{if(res.url().includes('/courses')||res.url().includes('/js/app.js'))console.log('BROWSER RESPONSE',res.status(),res.url())});
 await page.goto('/signup');await page.getByLabel('Display name').fill('E2E Learner');await page.getByLabel('Email address').fill(email);await page.getByLabel('Password').fill('a-very-long-password');await page.getByRole('button',{name:/Create account/}).click();await expect(page).toHaveURL(/dashboard/);
 const coursesResponse=await page.request.get('/api/v1/courses');
 console.log('E2E courses API status:',coursesResponse.status());
 console.log('E2E courses API response:',(await coursesResponse.text()).slice(0,2500));
 const navResponse=await page.goto('/courses');
 console.log('E2E courses navigation:',navResponse?.status(),page.url(),(await navResponse?.text()||'').slice(0,600));
 await page.waitForTimeout(1200);
 console.log('E2E courses page:',(await page.locator('body').innerText()).slice(0,1800));
 await expect(page.getByRole('heading',{name:'All learning paths',exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:/View course/}).first()).toBeVisible();
 await page.getByRole('link',{name:/View course/}).first().click();await page.getByRole('button',{name:/Enroll in this course/}).click();await page.waitForLoadState('domcontentloaded');await page.getByRole('link',{name:/Continue learning/}).first().click();
 await expect(page.locator('.textbook-main h1')).toBeVisible();await page.getByRole('button',{name:/Mark lesson complete/}).click();await expect(page.getByRole('button',{name:/Lesson completed/})).toBeDisabled();
 await page.context().grantPermissions(['clipboard-read','clipboard-write']);
 await page.locator('.textbook-lesson-link').filter({hasText:'Images and alternative text'}).click();
 const codePanel=page.locator('.lesson-code-panel').first();
 await expect(codePanel).toBeVisible();
 const copyButton=codePanel.locator('.lesson-copy-code');
 await copyButton.click();
 await expect(copyButton).toHaveText('Copied');
 await page.goto('/profile');await expect(page.getByText('First lesson').first()).toBeVisible();await expect(page.getByText('Lessons finished').first()).toBeVisible();await page.getByLabel('Display name').fill('E2E Builder');const profileUpdate=page.waitForResponse(r=>r.url().endsWith('/api/v1/account/profile')&&r.request().method()==='PATCH');await page.getByRole('button',{name:'Save profile'}).click();expect((await profileUpdate).status()).toBe(200);await expect(page.locator('#display-name')).toHaveValue('E2E Builder');
 await page.locator('#avatar-file').setInputFiles('e2e/fixtures/avatar.png');await page.getByRole('button',{name:'Upload picture'}).click();await expect(page.locator('#avatar-preview img')).toBeVisible();
});

test('public landing renders without waiting for session lookup',async({page})=>{
 await page.route('**/api/v1/auth/me',async route=>{
  await new Promise(resolve=>setTimeout(resolve,5000));
  await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({user:null})});
 });
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/A learning space for people ready to/i})).toBeVisible({timeout:2500});
 await expect(page.locator('.wordmark').first()).toBeVisible();
});
