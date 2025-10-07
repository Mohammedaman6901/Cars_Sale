import { newE2EPage } from '@stencil/core/testing';

describe('app-cars', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<app-cars></app-cars>');

    const element = await page.find('app-cars');
    expect(element).toHaveClass('hydrated');
  });
});
