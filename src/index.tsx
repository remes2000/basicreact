import { BasicReact } from "./basicreact.js";

const increment = () => {
  console.log('increment');
}

const decrement = () => {
  console.log('decrement');
};

const myApp = (
  <section className="box-container">
    <div>0</div>
    <div>
      <button onclick={decrement}>-</button>
      <button onclick={increment}>+</button>
    </div>
  </section>
);

const root = document.querySelector('#root');
BasicReact.render(myApp, root);
