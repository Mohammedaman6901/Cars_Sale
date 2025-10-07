import { newSpecPage } from '@stencil/core/testing';
import { AppCarDetail } from '../app-car-detail';

describe('app-car-detail', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [AppCarDetail],
      html: `<app-car-detail></app-car-detail>`,
    });
    expect(page.root).toEqualHtml(`
      <app-car-detail>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </app-car-detail>
    `);
  });
});
