import { useNavigate } from "react-router-dom";

interface CardProps {
  title: string;
  desc: string;
  to: string;
}

function Card({ title, desc, to }: CardProps) {
  const navigate = useNavigate();
  return (
    <div className="card" onClick={() => navigate(to)}>
      <h2 className="card-title">{title}</h2>
      <p className="card-desc">{desc}</p>
    </div>
  );
}

export default Card;
