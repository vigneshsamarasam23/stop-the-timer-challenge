import { useState, useRef } from "react";
export default function Player() {
  const [playerName, setPlayerName] = useState();
  const name = useRef();
  function handleClick() {
    setPlayerName(name.current.value);
    name.current.value = "";
  }
  // the current above holds input as it is referenced using ref
  // ref can be used as an alternate for the above

  return (
    <section id="player">
      <h2>Welcome {playerName ? playerName : "Unknown"} </h2>
      <p>
        <input ref={name} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
