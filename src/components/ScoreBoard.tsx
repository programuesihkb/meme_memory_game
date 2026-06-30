import '../styles/ScoreBoard.css';

const ScoreBoard = (
  { category, setCategory, score, highScore }: { category: string; setCategory: (category: string) => void; score: number; highScore: number }
) => {


  return (
    <div className="score-board-container">
        <h3 className="rules">Get points by clicking on an image but don't click on any more than once!</h3>
        <div className="category-dropdown">
            <p>Choose GIF Weapon of choice:</p>
            <select className="category-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="classic+meme">Classic Meme</option>
                <option value="trending">Trending</option>
                <option value="funny">Funny</option>
                <option value="cute">Cute</option>
            </select>
        </div>
        <div className="score-board">
            <div className="score-cell">
                <span className="score-label">SCORE</span>
                <span className="score-value">{score}</span>
            </div>
            <div className="score-cell">
                <span className="score-label">BEST</span>
                <span className="score-value">{highScore}</span>
            </div>
        </div>
    </div>
  );
};

export default ScoreBoard;