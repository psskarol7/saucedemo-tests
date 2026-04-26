import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { InventoryPage } from '../page-objects/InventoryPage';
import { CheckoutPage } from '../page-objects/CheckoutPage';

test.describe('Saucedemo testy', () => {

  test('TC1: Uspesne prihlasenie', async ({ page }) => {
    // Dolezitost testu:
    // Bez prihlasenia sa neda nakupovat. To je absolutna zakladna vec celej aplikacie.
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Overime ze sme dnu, ci tam su produkty.
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC2: Zablokovany uzivatel - chybova hlaska', async ({ page }) => {
    // Dolezitost testu:
    // Ide o bezpecnost a UX. Uzivatel musie vediet, ze ma zamknuty ucet, inak by to vyzeralo ako chyba.
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('locked_out_user', 'secret_sauce');

    // Kontrolujeme cerveny error text.
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Sorry, this user has been locked out.');
  });

  test('TC3: Pridavanie do kosika', async ({ page }) => {
    // Dolezitost testu: 
    // Ked sa v eshope neda pridat produkt do kosika, tak eshop nezarobi nic. Je to core funkcia.
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Pridame batoh.
    await inventoryPage.addBackpackToCart();

    // Hore v kosiku musi byt jednotka.
    const cartCount = await inventoryPage.getCartBadgeCount();
    expect(cartCount).toBe('1');
  });

  test('TC4: Cely proces nakupu', async ({ page }) => {
    // Dolezitost testu: 
    // Testuje sa cely proces nakupu od A po Z. Ak by nebol funkcny, nemozu sa robit ziadne objednavky.
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Pridame bundu do kosika a ideme tam.
    await inventoryPage.addFleeceJacketToCart();
    await inventoryPage.goToCart();

    // Ideme do checkoutu.
    await checkoutPage.startCheckout();

    // Vyplname udaje nakupujuceho.
    await checkoutPage.fillCustomerInfo('Peter', 'Hruska', '03401');

    // Pokracujeme na sumarizaciu a potvrdime.
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();

    // Kontrola finalnej obrazovky.
    const header = await checkoutPage.getSuccessMessage();
    expect(header).toBe('Thank you for your order!');
  });
});
