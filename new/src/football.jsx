import React from "react";

function Goal() {
  return <h2>Goal!</h2>;
}

function MissedGoal() {
  return <h2>Missed Goal!</h2>;
}

function Football() {
  const isGoal = false; // change to false to test

  return (
    <div>
      <h1>Football</h1>
      {isGoal ? <Goal /> : <MissedGoal />}
    </div>
  );
}

export default Football;