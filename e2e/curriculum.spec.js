import {test,expect} from '@playwright/test';

test('course sources and licence metadata are shown on a separate credits page',async({page})=>{
 const response=await page.request.get('/api/v1/courses/html-complete-path/credits');
 expect(response.status()).toBe(200);
 const payload=await response.json();
 expect(payload.credits.length).toBeGreaterThan(0);
 expect(payload.credits[0].url).toMatch(/^https?:\/\//);
 await page.goto('/courses/html-complete-path');
 await expect(page.getByRole('link',{name:/Source credits/})).toBeVisible();
 await page.getByRole('link',{name:/Source credits/}).click();
 await expect(page.getByRole('heading',{name:/Sources & credits/})).toBeVisible();
 await expect(page.getByText(/Original source links and supplied licence information/)).toBeVisible();
});
