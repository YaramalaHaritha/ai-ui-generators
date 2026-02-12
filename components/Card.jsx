export default function Card({ title = "Card", content }) {
  return (
    <div
      style={{
        flex: 1,
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>
      <p>{content}</p>
    </div>
  );
}


