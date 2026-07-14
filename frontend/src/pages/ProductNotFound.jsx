import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/notFound.css";

export default function ProductNotFound() {
const navigate = useNavigate();
const visorRef = useRef(null);
const cordRef = useRef(null);

useEffect(() => {
	// 1. Draw Visor
	const canvas = visorRef.current;
	if (canvas) {
		const ctx = canvas.getContext("2d");
		ctx.beginPath();
		ctx.moveTo(5, 45);
		ctx.bezierCurveTo(15, 64, 45, 64, 55, 45);
		ctx.lineTo(55, 20);
		ctx.bezierCurveTo(55, 15, 50, 10, 45, 10);
		ctx.lineTo(15, 10);
		ctx.bezierCurveTo(15, 10, 5, 10, 5, 20);
		ctx.lineTo(5, 45);

		ctx.fillStyle = "#2f3640";
		ctx.strokeStyle = "#f5f6fa";
		ctx.lineWidth = 2;
		ctx.fill();
		ctx.stroke();
	}

	// 2. Animate Cord
	const cordCanvas = cordRef.current;
	if (!cordCanvas) return;
	const ctx = cordCanvas.getContext("2d");

	let y1 = 160;
	let y2 = 100;
	let y3 = 100;

	let y1Forward = true;
	let y2Forward = false;
	let y3Forward = true;

	let animationFrameId;

	function animate() {
		animationFrameId = requestAnimationFrame(animate);
		ctx.clearRect(0, 0, 500, 500);

		ctx.beginPath();
		ctx.moveTo(130, 170);
		ctx.bezierCurveTo(250, y1, 345, y2, 400, y3);

		ctx.strokeStyle = "white";
		ctx.lineWidth = 8;
		ctx.stroke();

		if (y1 === 100) y1Forward = true;
		if (y1 === 300) y1Forward = false;
		if (y2 === 100) y2Forward = true;
		if (y2 === 310) y2Forward = false;
		if (y3 === 100) y3Forward = true;
		if (y3 === 317) y3Forward = false;

		y1Forward ? (y1 += 1) : (y1 -= 1);
		y2Forward ? (y2 += 1) : (y2 -= 1);
		y3Forward ? (y3 += 1) : (y3 -= 1);
	}

	animate();

	return () => {
		cancelAnimationFrame(animationFrameId);
	};
}, []);

return (
	<div className="notfound-container">
	<div className="moon"></div>
	<div className="moon__crater moon__crater1"></div>
	<div className="moon__crater moon__crater2"></div>
	<div className="moon__crater moon__crater3"></div>

	<div className="star star1"></div>
	<div className="star star2"></div>
	<div className="star star3"></div>
	<div className="star star4"></div>
	<div className="star star5"></div>

	<div className="error">
		<div className="error__title">404</div>
		<div className="error__subtitle">Hmmm...</div>
		<div className="error__description">
			We couldn't find the product you're looking for. It seems to have floated away into deep space.
		</div>
		<button className="error__button error__button--active" onClick={() => navigate("/")}>
		GO HOME
		</button>
	</div>

	<div className="astronaut">
		<div className="astronaut__backpack"></div>
		<div className="astronaut__body"></div>
		<div className="astronaut__body__chest"></div>
		<div className="astronaut__arm-left1"></div>
		<div className="astronaut__arm-left2"></div>
		<div className="astronaut__arm-right1"></div>
		<div className="astronaut__arm-right2"></div>
		<div className="astronaut__arm-thumb-left"></div>
		<div className="astronaut__arm-thumb-right"></div>
		<div className="astronaut__leg-left"></div>
		<div className="astronaut__leg-right"></div>
		<div className="astronaut__foot-left"></div>
		<div className="astronaut__foot-right"></div>
		<div className="astronaut__wrist-left"></div>
		<div className="astronaut__wrist-right"></div>

		<div className="astronaut__cord">
		<canvas ref={cordRef} id="cord" height="500" width="500"></canvas>
		</div>

		<div className="astronaut__head">
		<canvas ref={visorRef} id="visor" width="60" height="60"></canvas>
		<div className="astronaut__head-visor-flare1"></div>
		<div className="astronaut__head-visor-flare2"></div>
		</div>
	</div>
	</div>
);
}
