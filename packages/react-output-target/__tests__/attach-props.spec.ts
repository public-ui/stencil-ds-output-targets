import { attachProps } from '../react-component-lib/utils/attachProps';

describe('attachProps', () => {
  let node: HTMLElement;

  beforeEach(() => {
    node = document.createElement('div');
  });

  it('sets props and reflects string props as attributes', () => {
    attachProps(node, { myProp: 'value' });

    expect((node as any).myProp).toBe('value');
    expect(node.getAttribute('my-prop')).toBe('value');
  });

  it('resets an omitted prop to undefined so the element does not keep a stale value', () => {
    const icons = { left: { icon: 'kolicon-check' } };
    attachProps(node, { _label: 'Weiter', _icons: icons });
    expect((node as any)._icons).toBe(icons);

    attachProps(node, { _label: 'Weiter' }, { _label: 'Weiter', _icons: icons });

    expect((node as any)._icons).toBeUndefined();
  });

  it('removes the reflected attribute of an omitted string prop', () => {
    attachProps(node, { myProp: 'on' });
    expect(node.hasAttribute('my-prop')).toBe(true);

    attachProps(node, {}, { myProp: 'on' });

    expect(node.hasAttribute('my-prop')).toBe(false);
    expect((node as any).myProp).toBeUndefined();
  });

  it('keeps a prop that is present in both renders untouched', () => {
    attachProps(node, { myProp: 'on' });
    attachProps(node, { myProp: 'on' }, { myProp: 'on' });

    expect((node as any).myProp).toBe('on');
    expect(node.hasAttribute('my-prop')).toBe(true);
  });

  it('removes the listener of an omitted event prop', () => {
    const handler = jest.fn();
    attachProps(node, { onMyEvent: handler });
    node.dispatchEvent(new Event('myEvent'));
    expect(handler).toHaveBeenCalledTimes(1);

    attachProps(node, {}, { onMyEvent: handler });
    node.dispatchEvent(new Event('myEvent'));

    expect(handler).toHaveBeenCalledTimes(1);
  });
});
