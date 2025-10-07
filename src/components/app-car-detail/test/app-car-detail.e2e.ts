import { newE2EPage } from '@stencil/core/testing';

describe('app-car-detail', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<app-car-detail></app-car-detail>');

    const element = await page.find('app-car-detail');
    expect(element).toHaveClass('hydrated');
  });
});
