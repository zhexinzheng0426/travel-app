function SpotCard(props) {
  return (
    <div className="card">
      <span className="tag">{props.spot.category}</span>
      <h3>{props.spot.name}</h3>
      <p className="location">📍 {props.spot.city}</p>
      <p className="desc">{props.spot.description}</p>
    </div>
  );
}

export default SpotCard;