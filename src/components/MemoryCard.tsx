import '../styles/MemoryCard.css';


const MemoryCard = ({ url, title, onClick }: { url: string; title: string; onClick: () => void }) => {
  return (
    <div className="memory-card" onClick={onClick}>
        <img src={url} alt={title} className="meme-image" />
        <p className="meme-title">{title}</p>
    </div>
  );
};

export default MemoryCard;