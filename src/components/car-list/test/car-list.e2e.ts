import { newE2EPage } from '@stencil/core/testing';

describe('car-list', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<car-list></car-list>');

    const element = await page.find('car-list');
    expect(element).toHaveClass('hydrated');
  });
});
