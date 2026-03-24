import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import Convert from "./Convert";
// function Test() {
//   const [movieRating, setMovieRating] = React.useState(0);
//   return (
//     <div>
//       <StarRating color="blue" maxRating={10} onSetRating={setMovieRating} />
//       <p>This movie was rated {movieRating} stars</p>
//     </div>
//   );
// }

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <Convert /> */}
    {/* <StarRating
      maxRating={5}
      message={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
    />
    <StarRating size={24} color="red" defaultRating={3} />
    <Test /> */}
  </React.StrictMode>,
);
