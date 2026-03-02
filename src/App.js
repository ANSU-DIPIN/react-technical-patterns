/*
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}
import { Toggle } from "./Toggle";
*/
import Toggle from "./Toggle";
import ListApp from "./ListApp";
import UserFetcher from "./UserFetcher";

export default function App() {
  return (
    <div
      style={{ fontFamily: "sans-serif", maxWidth: "400px", margin: "auto" }}
    >
      <h1>React Practice</h1>
      <hr />

      <section>
        <h3>Exercise 1: State</h3>
        <Toggle />
      </section>
      <hr />

      <section>
        <h3>Exercise 2: Lists</h3>
        <ListApp />
      </section>
      <hr />

      <section>
        <h3>Exercise 3: API</h3>
        <UserFetcher />
      </section>
    </div>
  );
}
