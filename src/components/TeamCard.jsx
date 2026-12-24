import PhotoFrame from "./PhotoFrame.jsx";
import "../styles/TeamCard.css";

export default function TeamCard({ member, photo }) {
  return (
    <div className="team-card">
      <PhotoFrame src={photo} alt={member.name} label="Photo" ratio="3 / 4" />
      <h3 className="team-card__name">{member.name}</h3>
      <p className="team-card__role">{member.role}</p>
    </div>
  );
}
