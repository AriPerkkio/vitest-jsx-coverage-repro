export function Header(props: { condition?: boolean }) {
  return (
    <header>
      <h1>Hello world</h1>

      {props.condition ? <First /> : <Second />}

      {props.condition && <First />}

      <p>Example</p>
    </header>
  );
}

function First() {
  return <div>First Component</div>;
}

function Second() {
  return <div>Second Component</div>;
}
