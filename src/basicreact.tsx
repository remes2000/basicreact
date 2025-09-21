const BasicReact = {
  hello: () => { console.log('Hello World') },
  createElement: (...args) => {
    console.log(args);
    return null;
  },
};

export { BasicReact };
