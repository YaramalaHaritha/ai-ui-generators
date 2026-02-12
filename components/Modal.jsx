export default function Modal({ title, children }) {
  return (
    <div className="modal">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}
