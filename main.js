    console.log(React)
    const { createElement: h, useState } = React;
    const { createRoot } = ReactDOM;

    function App() {
      const [count, setCount] = useState(0);
      return h("div", { style: { fontFamily: "sans-serif", padding: 20 } },
        h("h1", null, "Hello React (defer load)"),
        h("p", null, `Count: ${count}`),
        h("button", { onClick: () => setCount(c => c + 1) }, "Increment")
      );
    }

    const root = createRoot(document.getElementById("root"));
    root.render(h(App));