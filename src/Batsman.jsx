import { useState } from "react";
import './App.css'

export default function CricketMatch() {

    const [P1score, setP1Score] = useState(0);
    const [P2score, setP2Score] = useState(0);
    
    const [allRuns, setAllRuns] = useState(0);
    const handleSingles1 = () => {
        setP1Score(P1score + 1);
        setAllRuns(allRuns + 1);
    }
    const handleFour1 = () => {
        setP1Score(P1score + 4);
        setAllRuns(allRuns + 4);
    }
    const handleSix1 = () => {
        setP1Score(P1score + 6);
        setAllRuns(allRuns + 6);
    }
    const handleSingles2 = () => {
        setP2Score(P2score + 1);
        setAllRuns(allRuns + 1);
    }
    const handleFour2 = () => {
        setP2Score(P2score + 4);
        setAllRuns(allRuns + 4);
    }
    const handleSix2 = () => {
        setP2Score(P2score + 6);
        setAllRuns(allRuns + 6);
    }

    return (
        <div className="cricket-board">
            {/* Total Score Section */}
            <div className="total-score-header">
                <h1>Total Team Runs</h1>
                <div className="all-runs-display">{allRuns}</div>
            </div>

            <div className="players-grid">
                {/* Player 1 Card */}
                <div className="player-card">
                    <h2 className="player-name">John Doe</h2>
                    {P1score >= 100 && P1score < 200 && <div className="milestone-alert">Century! 💯</div>}
                    {P1score >= 200 && <div className="milestone-alert">Double Century! 💯</div>}
                    <p className="player-score-label">Score: <span className="score-num">{P1score}</span></p>
                    <div className="btn-group">
                        <button className="custom-button" onClick={handleSingles1}>Singles</button>
                        <button className="custom-button" onClick={handleFour1}>Four</button>
                        <button className="custom-button" onClick={handleSix1}>Six</button>
                    </div>
                </div>

                {/* Player 2 Card */}
                <div className="player-card">
                    <h2 className="player-name">Jane Smith</h2>
                    {P2score >= 100 && P2score < 200 && <div className="milestone-alert">Century! 💯</div>}
                    {P2score >= 200 && <div className="milestone-alert">Double Century! 💯</div>}
                    <p className="player-score-label">Score: <span className="score-num">{P2score}</span></p>
                    <div className="btn-group">
                        <button className="custom-button" onClick={handleSingles2}>Singles</button>
                        <button className="custom-button" onClick={handleFour2}>Four</button>
                        <button className="custom-button" onClick={handleSix2}>Six</button>
                    </div>
                </div>
            </div>
        </div>
    );
}