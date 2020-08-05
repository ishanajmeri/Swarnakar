import { expect } from 'chai';

import { updateContent, Renderer } from '@gqlapp/testing-client-react';

describe('Currency UI works', () => {
  const renderer = new Renderer({});
  const app = renderer.mount();
  renderer.history.push('/Currency');
  const content = updateContent(app.container);

  it('Currency page renders on mount', () => {
    // tslint:disable:no-unused-expression
    expect(content).to.not.be.empty;
  });

  it('Currency page has title', async () => {
    expect(content.textContent).to.include('Hello, This is the Currency module');
  });
});
