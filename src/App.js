// // // App.js
// // import React from "react";

// // class LifecycleDemo extends React.Component {
// //   constructor(props) {
// //     super(props);

// //     // Initial state
// //     this.state = {
// //       count: 0,
// //       showChild: true,
// //     };

// //     console.log("👉 Constructor: Component is being created");
// //   }

// //   // -------------------------------
// //   // 1. componentDidMount()
// //   // -------------------------------
// //   // Runs ONCE after the component is first rendered into the DOM
// //   componentDidMount() {
// //     console.log("✅ componentDidMount: Component mounted");
// //     // Example: Fetch data, set up subscriptions, start timers, etc.
// //   }

// //   // -------------------------------
// //   // 2. componentDidUpdate()
// //   // -------------------------------
// //   // Runs every time the component updates (state or props change)
// //   componentDidUpdate(prevProps, prevState) {
// //     console.log("🔄 componentDidUpdate: Component updated");

// //     // Example: Compare old and new state
// //     if (prevState.count !== this.state.count) {
// //       console.log(`Count changed from ${prevState.count} → ${this.state.count}`);
// //     }
// //   }

// //   // -------------------------------
// //   // 3. componentWillUnmount()
// //   // -------------------------------
// //   // Runs right before the component is removed from the DOM
// //   componentWillUnmount() {
// //     console.log("❌ componentWillUnmount: Component will be removed");
// //     // Example: Cleanup timers, subscriptions, event listeners
// //   }

// //   // -------------------------------
// //   // 4. shouldComponentUpdate()
// //   // -------------------------------
// //   // Controls whether a re-render should happen (optimization)
// //   shouldComponentUpdate(nextProps, nextState) {
// //     console.log("🧐 shouldComponentUpdate: Checking if re-render is needed");

// //     // Example: Prevent re-render if count is greater than 5
// //     if (nextState.count > 5) {
// //       console.log("Skipping update since count > 5");
// //       return false; // ❌ Stop re-render
// //     }

// //     return true; // ✅ Allow re-render
// //   }

// //   // Event handler: increment count
// //   increment = () => {
// //     this.setState({ count: this.state.count + 1 });
// //   };

// //   // Toggle child component (to test componentWillUnmount)
// //   toggleChild = () => {
// //     this.setState({ showChild: !this.state.showChild });
// //   };

// //   render() {
// //     console.log("🎨 Render: Drawing the UI");
// //     return (
// //       <div style={{ padding: "20px", border: "2px solid black" }}>
// //         <h1>🟢 React Lifecycle Demo (Class Components)</h1>
// //         <p>Count: {this.state.count}</p>

// //         <button onClick={this.increment}>Increment</button>
// //         <button onClick={this.toggleChild}>
// //           {this.state.showChild ? "Hide" : "Show"} Child
// //         </button>

// //         {/* Conditionally render a child to test componentWillUnmount */}
// //         {this.state.showChild && <ChildComponent />}
// //       </div>
// //     );
// //   }
// // }

// // // Simple Child Component to test unmount
// // class ChildComponent extends React.Component {
// //   componentWillUnmount() {
// //     console.log("❌ Child component unmounted");
// //   }

// //   render() {
// //     return <h3>I am a child component 👶</h3>;
// //   }
// // }

// // export default LifecycleDemo;
// import React from "react";

// class LifecycleDemo extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = { count: 0 };
//     console.log("🔵 constructor: Component created");
//   }

//   componentDidMount() {
//     console.log("🟢 componentDidMount: Mounted in DOM");
//   }

//   shouldComponentUpdate(nextProps, nextState) {
//     console.log("🟡 shouldComponentUpdate: Checking update...");
//     return true; // return false to block re-render
//   }

//   componentDidUpdate(prevProps, prevState) {
//     console.log("🟠 componentDidUpdate: Component updated");
//   }

//   componentWillUnmount() {
//     console.log("🔴 componentWillUnmount: Component will be removed");
//   }

//   render() {
//     console.log("⚪ render: Drawing UI");
//     return (
//       <div>
//         <p>Count: {this.state.count}</p>
//         <button onClick={() => this.setState({ count: this.state.count + 1 })}>
//           Increment
//         </button>
//       </div>
//     );
//   }
// }

// export default LifecycleDemo;
import React from "react";

class LifecycleDemo extends React.Component {
  componentDidMount() {
    console.log("🟢 componentDidMount: Mounted in DOM");
  }

  componentWillUnmount() {
    console.log("🔴 componentWillUnmount: Component will be removed");
  }

  render() {
    return <h2>Lifecycle Component Active</h2>;
  }
}

function App() {
  const [show, setShow] = React.useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Component" : "Show Component"}
      </button>

      {show && <LifecycleDemo />}
    </div>
  );
}

export default App;
