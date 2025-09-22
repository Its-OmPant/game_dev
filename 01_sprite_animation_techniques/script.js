const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const dropdown = document.querySelector("select");
const spriteSheet = document.querySelector("#spritesheet");

const CANVAS_WIDTH = (canvas.width = 600);
const CANVAS_HEIGHT = (canvas.height = 600);

const spriteWidth = 575;
const spriteHeight = 523;

let gameFrames = 0;
let speed = 10;

let active_animation = "Idle";
dropdown.addEventListener("change", (e) => {
	active_animation = e.target.value;
});

// 1 - All animations from spritesheet
const animations = [
	{
		name: "Idle",
		frame: 7,
	},
	{
		name: "Fly",
		frame: 7,
	},
	{
		name: "Jump",
		frame: 7,
	},
	{
		name: "Run",
		frame: 9,
	},
	{
		name: "Dizzy",
		frame: 11,
	},
	{
		name: "Sitting",
		frame: 5,
	},
	{
		name: "Spin",
		frame: 7,
	},
	{
		name: "Bite",
		frame: 7,
	},
	{
		name: "Knockout",
		frame: 12,
	},
	{
		name: "Collide",
		frame: 4,
	},
];

const animationDetails = {};

// 2 -  Generating animation Details
animations.forEach((animation, index) => {
	let frameObj = {
		locations: [],
	};

	// generating locations details from animations
	for (let i = 0; i < animation.frame; i++) {
		let obj = {};
		obj.frameX = i * spriteWidth;
		obj.frameY = index * spriteHeight;
		frameObj.locations.push(obj);
	}
	animationDetails[animation.name] = frameObj;
});

// 3 - Drawing animation based on animation Details
function draw() {
	ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

	let position =
		Math.floor(gameFrames / speed) %
		animationDetails[active_animation].locations.length;
	let frameX = position * spriteWidth;
	let frameY = animationDetails[active_animation].locations[0].frameY;
	ctx.drawImage(
		spriteSheet,
		frameX,
		frameY,
		spriteWidth,
		spriteHeight,
		0,
		0,
		spriteWidth,
		spriteHeight
	);
	gameFrames++;
	requestAnimationFrame(draw);
}

draw();
