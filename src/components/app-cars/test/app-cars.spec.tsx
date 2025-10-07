import { newSpecPage } from '@stencil/core/testing';
import { AppCars } from '../app-cars';

describe('app-cars', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [AppCars],
      html: `<app-cars></app-cars>`,
    });
    expect(page.root).toEqualHtml(`
      <app-cars>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </app-cars>
    `);
  });
});
