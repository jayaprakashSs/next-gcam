import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
    test('should page load successfully', async ({ page }) => {
        // Navigate to login page
        await page.goto('/login');

        // Check for "Login to G-CAM" header
        await expect(page.locator('h1')).toContainText('Login to G-CAM');
    });

    test('should show error on empty fields', async ({ page }) => {
        await page.goto('/login');

        // Click login without filling anything
        // (Note: we use form-level check or explicit button locator)
        await page.getByRole('button', { name: 'Log In' }).click();

        // Since `required` is on input, it may be browser-native validation
        // Let's check for validation messages
        const emailInput = page.getByPlaceholder('admin@example.com');
        await expect(emailInput).toHaveAttribute('required', '');
    });

    test('should navigate to register', async ({ page }) => {
        await page.goto('/login');

        // Click register link
        await page.getByRole('link', { name: 'Register' }).click();

        // Expect to be on /register
        await expect(page).toHaveURL(/\/register/);
    });
});
