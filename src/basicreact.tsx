type VDOMElement = {
  type: string;
  props: Record<string, unknown> & { children: VDOMElement[] };
} | string;

const BasicReact = {
  createElement: (element: string, props: Record<string, unknown>, ...children: VDOMElement[]): VDOMElement => {
    return {
      type: element,
      props: {
        ...props,
        children
      }
    }
  },
  render(node: VDOMElement, container: Element) {
    if (typeof node === 'string') {
      const textNode = document.createTextNode(node);
      container.appendChild(textNode);
    } else {
      const element = document.createElement(node.type);
      const { children, ...props } = node.props;
      Object.entries(props).forEach(([key, value]) => element[key] = value);
      children.forEach(child => BasicReact.render(child, element));
      container.appendChild(element);
    }
  }
};

export { BasicReact };
