export default function Navbar({ title, items = [] }) {
  return (
    <nav>
      <h2>{title}</h2>
      {items.map((item, index) => {
        if (typeof item === "string") {
          return <span key={index}>{item}</span>;
        }

        if (item.type === "Button") {
          return <button key={index}>{item.props.label}</button>;
        }

        return null;
      })}
    </nav>
  );
}

