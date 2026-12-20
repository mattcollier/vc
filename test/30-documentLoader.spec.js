import chai from 'chai';
import {defaultDocumentLoader} from '../lib/index.js';

const {expect} = chai;

describe('Default document loader', () => {
  for(const url of [
    'https://www.w3.org/2018/credentials/v1',
    'https://www.w3.org/ns/credentials/v2'
  ]) {
    it(`isolates nested context data for ${url}`, async () => {
      const first = await defaultDocumentLoader(url);
      const second = await defaultDocumentLoader(url);
      expect(second.document).to.deep.equal(first.document);
      expect(second.document['@context']).to.be.an('object');
      expect(second.document['@context']).to.not.equal(
        first.document['@context']);
    });
  }

  it('rejects unknown context URLs', async () => {
    const url = 'https://example.invalid/context';
    let error;
    try {
      await defaultDocumentLoader(url);
    } catch(e) {
      error = e;
    }
    expect(error).to.be.an('error');
    expect(error.message).to.include('Document loader unable to load');
  });
});
