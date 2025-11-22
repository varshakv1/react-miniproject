import { createRoot } from "react-dom/client"
import "./index.css";

const root = createRoot(document.getElementById("root"));

function JsxCard() {
   return (
      <div className="card">
         <nav className="navbar">
            <img className="logo" src="./src\assets\react.svg" alt="" />
            <h1 className="heading">Rules of JSX</h1>
         </nav>
         <ul className="list">
            <li>Must have a parent element</li>
            <li>Close the tags properly</li>
            <li>Use classname instead of class</li>
            <li>use camelcase for attributes</li>
            <li>for javascript use flower braces</li>
         </ul>
      </div>
   );
}
root.render(<JsxCard />);