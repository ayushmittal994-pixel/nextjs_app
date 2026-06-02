"use client";

import { Activity, useState } from "react";

const App = () => {
  const [ShowHome, SetShowHome] = useState(true);
  return (
    <>
      <h1>Activity</h1>
      <button
        className="bg-amber-300 px-5 py-2 m-3"
        onClick={() => SetShowHome(true)}
      >
        Form
      </button>
      <button
        className="bg-amber-300 px-5 py-2 m-3"
        onClick={() => SetShowHome(false)}
      >
        User Form
      </button>
      <Activity mode={ShowHome == true ? "visible" : "hidden"}>
        <Home />
      </Activity>
      <Activity mode={ShowHome  == false? "visible" : "hidden"}>
        <Userform />
      </Activity>
   
    </>
  );
};

function Home() {
  return <h1>Home Page</h1>;
}

function Userform() {
  return (
    <>
      <input type="text" placeholder="enter value.." />
      <input type="text" placeholder="enter name.." />
      <input type="text" placeholder="enter age.." />
      <input type="text" placeholder="enter message.." />
    </>
  );
}
export default App;
