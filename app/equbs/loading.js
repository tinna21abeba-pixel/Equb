export default function Loading() {
  return (
    <div className="card" role="status" style={{ padding: "2rem", textAlign: "center" }}>
      <span className="eyebrow-label">Loading</span>
      <p className="card-subtitle" style={{ marginBottom: 0 }}>
        Retrieving Equb records...
      </p>
    </div>
  );
}