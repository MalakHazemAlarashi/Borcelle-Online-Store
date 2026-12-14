import { useState } from "react"
import { FiHeart } from "react-icons/fi"
import "./HeartButton.css"




const miniHearts = [
    { x: 0, y: -64, size: 20, rot: "-20deg", delay: 0, color: "#d82249" },
    { x: 23, y: -40, size: 12, rot: "35deg", delay: 0.04, color: "#ff7a9c" },
    { x: 55, y: -32, size: 17, rot: "25deg", delay: 0.02, color: "#ff3d71" },
    { x: 46, y: 0, size: 12, rot: "-30deg", delay: 0.08, color: "#ffb3c6" },
    { x: 55, y: 32, size: 18, rot: "40deg", delay: 0.05, color: "#d6174a" },
    { x: 23, y: 40, size: 11, rot: "-25deg", delay: 0.1, color: "#ff7a9c" },
    { x: 0, y: 64, size: 16, rot: "20deg", delay: 0.03, color: "#f52f5b" },
    { x: -23, y: 40, size: 13, rot: "30deg", delay: 0.09, color: "#ffb3c6" },
    { x: -55, y: 32, size: 19, rot: "-40deg", delay: 0.06, color: "#ff3d71" },
    { x: -46, y: 0, size: 12, rot: "25deg", delay: 0.12, color: "#ff7a9c" },
    { x: -55, y: -32, size: 17, rot: "-35deg", delay: 0.01, color: "#d6174a" },
    { x: -23, y: -40, size: 13, rot: "20deg", delay: 0.07, color: "#f52f5b" },
]



const HeartButton = ({ liked, onClick, disabled = false }) => {
    
    const [popping, setPopping] = useState(false)

    const handleClick = () => {
        
        if (!liked) {
            setPopping(true)
            
            setTimeout(() => setPopping(false), 1200)
        }

        onClick()
    }

    return (
        <button
            type="button"
            className={`heart-button btn bg-body border rounded ${popping ? "popping" : ""}`}
            onClick={handleClick}
            disabled={disabled}
            aria-label={liked ? "Remove from favourites" : "Add to favourites"}
        >
            <FiHeart className="heart-icon" style={{ fill: liked ? "#f52f5b" : "none" }} />

            {
                popping
                    ? miniHearts.map((heart, index) => (
                        <span
                            key={index}
                            className="mini-heart"
                            style={{
                                "--x": `${heart.x}px`,
                                "--y": `${heart.y}px`,
                                "--size": `${heart.size}px`,
                                "--rot": heart.rot,
                                "--delay": `${heart.delay}s`,
                                "--color": heart.color,
                            }}
                        >
                            ♥
                        </span>
                    ))
                    : <></>
            }
        </button>
    )
}

export default HeartButton
