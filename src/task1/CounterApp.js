import StepCounter from "./StepCounter";

function CounterApp() {

  return (
    <div>
      <h2>Lab 3.1 — Step Counters</h2>

      <StepCounter initialValue={0} step={1} />
      <StepCounter initialValue={10} step={5} />
    </div>
  );
}

export default CounterApp;