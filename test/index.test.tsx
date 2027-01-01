import React from 'react';
import TestRenderer from 'react-test-renderer';
import CodePreview from '../';

describe('<CodePreview />', () => {
  it('stacks the editor below the preview without forwarding direction to the DOM', () => {
    const component = TestRenderer.create(<CodePreview direction="vertical" />);
    const container = component.root.findAllByType('div')[0];
    expect(container.props.className).toContain('w-split-vertical');
    expect(container.props.direction).toBeUndefined();
    const panes = component.root.findAllByProps({ className: 'w-split-pane' });
    expect(panes[0].props.style.height).toBe(1);
    expect(panes[0].props.style.width).toBeUndefined();
  });

  it('Should output a CodePreview', () => {
    const component = TestRenderer.create(<CodePreview />);
    let tree = component.toJSON();
    if (tree && !Array.isArray(tree)) {
      /* eslint-disable jest/no-conditional-expect */
      expect(tree.type).toEqual('div');
      expect(tree.props.className).toEqual('w-split w-code-preview w-code-preview-bordered w-split-horizontal');
      expect(tree.props.style).toEqual({
        flex: 1,
      });
      expect(tree.children!.length).toEqual(3);
    }
  });
});
