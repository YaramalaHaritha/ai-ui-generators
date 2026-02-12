export default function Sidebar({ items }) {
  return (
    <div className="sidebar">
      {items?.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}
