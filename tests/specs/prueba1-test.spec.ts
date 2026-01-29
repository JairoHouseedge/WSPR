import { test, expect } from '@playwright/test';

test('Con menos de 9 semanas', async ({ page }) => {
    await page.goto('https://wspr-seeker-app-dev-lu4td.ondigitalocean.app/faqs');
    await expect(page.getByRole('button', { name: 'How does The MAP work?' })).toBeVisible();

    await page.getByRole('button', { name: 'Find Care Now' }).click();
    await expect(page.getByRole('button', { name: 'Close modal' })).toBeVisible();

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('button', { name: 'Go to previous step' })).toBeVisible();

    await page.getByRole('textbox', { name: 'MM' }).click();
    await page.getByRole('textbox', { name: 'MM' }).fill('11');
    await page.getByRole('textbox', { name: 'DD' }).click();
    await page.getByRole('textbox', { name: 'DD' }).fill('11');
    await page.getByRole('textbox', { name: 'YYYY' }).click();
    await page.getByRole('textbox', { name: 'YYYY' }).fill('2000');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Where are you located?' })).toBeVisible();

    await page.getByRole('textbox', { name: 'ZIP Code' }).click();
    await page.getByRole('textbox', { name: 'ZIP Code' }).fill('33128');
    await page.getByRole('button', { name: 'Miami, FL, USA' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('grid', { name: 'January' })).toBeVisible();

    await page.getByRole('button', { name: 'Go to the Previous Month' }).click();
    await expect(page.getByRole('grid', { name: 'December' })).toBeVisible();

    await page.getByRole('button', { name: 'Go to the Previous Month' }).click();
    await expect(page.getByRole('grid', { name: 'November' })).toBeVisible();

    await page.getByRole('button', { name: 'Friday, November 28th,' }).click();
    await expect(page.getByRole('row', { name: 'Sunday, November 23rd, 2025' })).toBeVisible();

    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Go back to form' })).toBeVisible();

    await page.getByRole('button', { name: 'Order Pills' }).click();
    await expect(page.getByRole('heading', { name: 'We need some basic' })).toBeVisible();

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('button', { name: 'Go to previous step' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'She/her' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'With what gender do you most' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'Woman/girl' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'How do you identify racially' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'Not listed' }).click();
    await expect(page.getByRole('textbox', { name: 'Please describe (optional)' })).toBeVisible();

    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'What best describes your' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'Heterosexual/straight' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Did you have a positive' })).toBeVisible();

    await page.locator('div').filter({ hasText: /^No, I had a negative pregnancy test\. I need pills for future use\.$/ }).first().click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Future Use Pills' })).toBeVisible();

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('heading', { name: 'Pregnancy & Gynecologic' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'None' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Medical History' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'None' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Do you agree with this' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'Yes' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Anything else you would like' })).toBeVisible();

    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Phone' }).click();
    await page.getByRole('textbox', { name: 'Phone' }).fill('+1 (222) 222-2222');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await page.getByRole('textbox', { name: 'Digit 1 of verification code' }).fill('1');
    await page.getByRole('textbox', { name: 'Digit 2 of verification code' }).fill('2');
    await page.getByRole('textbox', { name: 'Digit 3 of verification code' }).fill('3');
    await page.getByRole('textbox', { name: 'Digit 4 of verification code' }).fill('4');
    await page.getByRole('textbox', { name: 'Digit 5 of verification code' }).fill('5');
    await page.getByRole('textbox', { name: 'Digit 6 of verification code' }).fill('6');
    await expect(page.getByRole('button', { name: 'Resend code (51s)' })).toBeVisible();

    await page.getByRole('button', { name: 'Verify' }).click();
    await expect(page.getByRole('heading', { name: 'Shipping' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Patient Name' }).click();
    await page.getByRole('textbox', { name: 'Patient Name' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Patient Name' }).fill('JAIRO OSORIO TEST');
    await page.getByRole('textbox', { name: 'Patient Name' }).press('Tab');
    await page.getByRole('textbox', { name: 'Shipping Address' }).fill('PRUEBAS');
    await page.getByRole('textbox', { name: 'Shipping Address' }).press('Tab');
    await page.getByRole('textbox', { name: 'Address 2' }).fill('DIRECCION DE PRUEBAS');
    await page.getByRole('textbox', { name: 'Address 2' }).press('Tab');
    await page.getByRole('textbox', { name: 'City' }).fill('SAN PELAYO');
    await page.getByRole('textbox', { name: 'City' }).press('Tab');
    await page.getByRole('textbox', { name: 'State' }).fill('PELAYO');
    await page.getByRole('textbox', { name: 'State' }).press('Tab');
    await page.getByRole('textbox', { name: 'ZIP' }).fill('12345');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();

    await page.locator('label').filter({ hasText: 'Credit or debit card' }).click();
    await page.waitForTimeout(1000); // Pequeña espera para que Stripe inicialice

    const cardNumberFrame = page.frameLocator('#card-number-element iframe');
    await cardNumberFrame.getByRole('textbox', { name: 'Credit or debit card number' }).waitFor({ state: 'visible' });
    await cardNumberFrame.getByRole('textbox', { name: 'Credit or debit card number' }).fill('4242424242424242');

    const cardExpiryFrame = page.frameLocator('#card-expiry-element iframe');
    await cardExpiryFrame.getByRole('textbox', { name: 'Credit or debit card' }).waitFor({ state: 'visible' });
    await cardExpiryFrame.getByRole('textbox', { name: 'Credit or debit card' }).fill('12 / 29');


    const cardCvcFrame = page.frameLocator('#card-cvc-element iframe');
    await cardCvcFrame.getByRole('textbox', { name: 'Credit or debit card CVC/CVV' }).waitFor({ state: 'visible' });
    await cardCvcFrame.getByRole('textbox', { name: 'Credit or debit card CVC/CVV' }).fill('233');

    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Consent Forms' })).toBeVisible();

    await page.locator('.w-5.h-5.rounded-xs').first().click();
    await expect(page.getByRole('link', { name: 'Upgrade' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Type signature here...' }).click();
    await page.getByRole('textbox', { name: 'Type signature here...' }).fill('JAIRO OSORIO');
    await page.getByRole('button', { name: 'Sign and Complete' }).click();
    await page.getByText('Massachusetts Department of').click();
    await expect(page.getByRole('link', { name: 'Upgrade' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Type signature here...' }).click();
    await page.getByRole('textbox', { name: 'Type signature here...' }).fill('JAIRO OSORIO');
    await page.getByRole('button', { name: 'Sign and Complete' }).click();
    await page.getByText('Ultrasound Waiver').click();
    await expect(page.getByRole('link', { name: 'Upgrade' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Type signature here...' }).click();
    await page.getByRole('textbox', { name: 'Type signature here...' }).fill('JAIRO OSORIO');
    await page.getByRole('button', { name: 'Sign and Complete' }).click();
    await page.getByText('Terms of Use').click();
    await expect(page.getByRole('link', { name: 'Upgrade' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Type signature here...' }).click();
    await page.getByRole('textbox', { name: 'Type signature here...' }).fill('JAIRO OSORIO');
    await page.getByRole('button', { name: 'Sign and Complete' }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Create Security Q+A' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Create a security question' }).click();
    await page.getByRole('textbox', { name: 'Create a security question' }).fill('pregunta de pruebaS');
    await page.getByRole('textbox', { name: 'Create a security question' }).press('Tab');
    await page.getByRole('textbox', { name: 'Type your answer Answer' }).fill('test qA');
    await page.getByRole('textbox', { name: 'Type your answer Answer' }).press('Tab');
    await page.getByRole('textbox', { name: 'Confirm your answer Confirm' }).fill('test qA');
    await page.getByRole('button', { name: 'Review Info' }).click();
    await expect(page.getByRole('heading', { name: 'Review Info' })).toBeVisible();

    await page.getByRole('button', { name: 'Submit Order' }).click();
    await expect(page.getByRole('heading', { name: 'Order' })).toBeVisible();

    await page.getByRole('button', { name: 'Go to FAQs' }).click();
});