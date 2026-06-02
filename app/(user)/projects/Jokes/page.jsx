"use client";

import { useEffect, useState } from "react";

const Jokes = () => {
  const [jokes, SetJokes] = useState({});
  const [showJokes, SetshowJokes] = useState(true);
  const RandomJokes = async () => {
    const Api = "https://official-joke-api.appspot.com/random_joke";

    const res = await fetch(Api);
    const data = await res.json();
    SetJokes(data);
  };
  useEffect(() => {
    RandomJokes();
  }, []);

  return (
    <>
      <h1>{jokes.setup}</h1>

      {showJokes ? (
        <button onClick={()=>SetshowJokes(false)}>Reveal</button>
      ) : (
        <div>
          <h1>{jokes.punchline}</h1>
          <button onClick={()=>SetshowJokes(true)}>Hide Joke</button>
        </div>
      )}
    </>
  );
};

export default Jokes;
