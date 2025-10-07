import { newSpecPage } from '@stencil/core/testing';
import { CarList } from '../car-list';

describe('car-list', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [CarList],
      html: `<car-list></car-list>`,
    });
    expect(page.root).toEqualHtml(`
      <car-list>
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </car-list>
    `);
  });
});
