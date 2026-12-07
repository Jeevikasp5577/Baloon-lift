// Balloon Lift Challenge
// The canvas is the playfield; the controls and messages are regular HTML.

const canvas = document.getElementById("game-canvas");
const context = canvas.getContext("2d");
const altitudeDisplay = document.getElementById("altitude");
const scoreDisplay = document.getElementById("score");
const objectHeightDisplay = document.getElementById("object-height");
const windDisplay = document.getElementById("wind");
const progressFill = document.getElementById("progress-fill");
const balloonsRemainingDisplay = document.getElementById("balloons-remaining");
const timerStat = document.getElementById("timer-stat");
const levelTimerDisplay = document.getElementById("level-timer");
const messagePanel = document.getElementById("message-panel");
const messageIcon = document.getElementById("message-icon");
const messageTitle = document.getElementById("message-title");
const messageText = document.getElementById("message-text");
const startButton = document.getElementById("start-button");
const secondaryButton = document.getElementById("secondary-button");
const objectStatus = document.getElementById("object-status");
const attachmentButton = document.getElementById("attachment-button");
const releaseButton = document.getElementById("release-button");
const levelBadge = document.getElementById("level-badge");
const levelName = document.getElementById("level-name");
const targetHeightDisplay = document.getElementById("target-height");
const levelDescription = document.getElementById("level-description");
const objectProgressDisplay = document.getElementById("object-progress");
const mainMenuButton = document.getElementById("main-menu-button");
const mainMenuPanel = document.getElementById("main-menu-panel");
const mainMenuSummary = document.getElementById("main-menu-summary");
const menuPrimaryButton = document.getElementById("menu-primary-button");
const menuRestartButton = document.getElementById("menu-restart-button");
const levelSelectToggle = document.getElementById("level-select-toggle");
const levelSelect = document.getElementById("level-select");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const START_Y = 475;
const GOAL_Y = 76;
const LANDING_PLATFORM = {
  left: WIDTH / 2 - 67,
  top: GOAL_Y + 18,
  width: 134,
  height: 13
};
const LEVEL_TWO_DURATION = 60;
const LEVEL_THREE_DURATION = 45;
const SCORE_PER_DELIVERY = 1000;
const MOVING_PLATFORM_TEMPLATES = [
  { id: "lower-platform", label: "SLIDE", x: 190, y: 390, width: 170, height: 14, rangeX: 92, rangeY: 0, speed: 0.9, phase: 0.4, color: "#5cb9ad" },
  { id: "upper-platform", label: "LIFT", x: 630, y: 255, width: 150, height: 14, rangeX: 0, rangeY: 64, speed: 0.72, phase: 1.8, color: "#a18ad8" }
];
const LEVEL_THREE_PLATFORM_TEMPLATES = [
  { id: "lower-left-gate", label: "GATE 1", left: 30, top: 350, width: 350, height: 18, color: "#e5a56e", blocksBalloon: true },
  { id: "lower-right-gate", label: "GATE 1", left: 535, top: 350, width: 395, height: 18, color: "#e5a56e", blocksBalloon: true },
  { id: "upper-left-gate", label: "GATE 2", left: 30, top: 225, width: 210, height: 18, color: "#8f82c2", blocksBalloon: true },
  { id: "upper-right-gate", label: "GATE 2", left: 395, top: 225, width: 535, height: 18, color: "#8f82c2", blocksBalloon: true },
  { id: "side-ledge-left", label: "LEDGE", left: 55, top: 285, width: 140, height: 14, color: "#5daeb4", blocksBalloon: true },
  { id: "side-ledge-right", label: "LEDGE", left: 765, top: 285, width: 140, height: 14, color: "#5daeb4", blocksBalloon: true }
];
const MAX_ATTACHED_BALLOONS = 4;
const BALLOON_STOCK = MAX_ATTACHED_BALLOONS;
const BALLOON_LIFT_FORCE = 420;
const HELPER_BALLOON_LIFT_FORCE = 190;
const keys = { left: false, right: false, lift: false };

const balloon = {
  x: WIDTH / 2,
  y: START_Y,
  vx: 0,
  vy: 0,
  radius: 25,
  mass: 1
};

const levelOneClouds = [
  { x: 760, y: 285, width: 82, height: 34, speed: 13, phase: 1.4 }
];

const levelTwoClouds = [
  { x: 265, y: 380, width: 104, height: 42, speed: 20, phase: 0.4 },
  { x: 685, y: 280, width: 116, height: 45, speed: 24, phase: 2.1 },
  { x: 355, y: 178, width: 108, height: 42, speed: 19, phase: 4.2 }
];

const levelThreeClouds = [
  { x: 190, y: 360, width: 110, height: 44, speed: 30, phase: 1.2 },
  { x: 700, y: 260, width: 118, height: 46, speed: 32, phase: 2.3 },
  { x: 380, y: 165, width: 110, height: 42, speed: 27, phase: 4.7 }
];

let clouds = levelOneClouds.map((cloud) => ({ ...cloud }));

const backgroundClouds = [
  { x: 95, y: 115, size: 0.75 },
  { x: 840, y: 205, size: 0.9 },
  { x: 130, y: 300, size: 0.65 },
  { x: 830, y: 430, size: 0.7 }
];

const levelOneObjects = [
  { type: "box", label: "light box", x: 750, y: 405, size: 24, color: "#ff8fa3", accent: "#ffe082", phase: 0.8, mass: 0.25, targetHeight: 300, targetColor: "#4ea88d" },
  { type: "star", label: "tiny star", x: 190, y: 415, size: 17, color: "#ffd166", phase: 1.6, mass: 0.1, targetHeight: 450, targetColor: "#d99b43" },
  { type: "box", label: "medium box", x: 570, y: 405, size: 28, color: "#9b8de2", accent: "#fff0a3", phase: 2.8, mass: 0.65, targetHeight: 600, targetColor: "#7189cf" }
];

const levelTwoObjects = [
  { type: "box", label: "heavy box", x: 790, y: 355, size: 36, color: "#72c8e8", accent: "#ff9f68", phase: 1.8, mass: 2.2, targetHeight: 650, targetColor: "#7189cf" },
  { type: "box", label: "medium box", x: 165, y: 420, size: 27, color: "#ff8fa3", accent: "#ffe082", phase: 4.4, mass: 0.65, targetHeight: 450, targetColor: "#d99b43" },
  { type: "star", label: "small star", x: 575, y: 420, size: 21, color: "#ffd166", phase: 0.5, mass: 0.1, targetHeight: 300, targetColor: "#4ea88d" }
];

const levelThreeObjects = [
  { type: "box", label: "sky crate", x: 790, y: 315, size: 38, color: "#72c8e8", accent: "#ff9f68", phase: 1.3, mass: 2.5, targetHeight: 700, targetColor: "#7189cf" },
  { type: "box", label: "cargo box", x: 165, y: 420, size: 29, color: "#ff8fa3", accent: "#ffe082", phase: 3.4, mass: 0.9, targetHeight: 500, targetColor: "#d99b43" },
  { type: "star", label: "gold star", x: 575, y: 420, size: 22, color: "#ffd166", phase: 0.5, mass: 0.1, targetHeight: 350, targetColor: "#4ea88d" }
];

let floatingObjects = makeLevelObjects(levelOneObjects);

let gameState = "ready";
let lastTime = 0;
let elapsed = 0;
let wind = 0;
let animationFrame = 0;
let currentLevel = 1;
let score = 0;
let completedLevels = new Set();
let scoredDeliveries = new Set();
let highestUnlockedLevel = 1;
let remainingTime = LEVEL_TWO_DURATION;
let balloonsRemaining = BALLOON_STOCK;
let levelCompleted = false;
let waitingForNextObject = false;
let selectedObject = null;
let attachedObject = null;
let attachedBalloonCount = 0;
let attachmentSide = 1;
let menuReturnState = null;
let autoAdvanceTimeout = null;

function makeLevelObjects(templates) {
  return templates.map((object) => ({
    ...object,
    spawnX: object.x,
    spawnY: object.y,
    spawnPhase: object.phase,
    falling: false,
    completed: false,
    vx: 0,
    vy: 0,
    platformId: null
  }));
}

function makeLevelClouds(templates) {
  return templates.map((cloud) => ({ ...cloud }));
}

function getLevelConfig(level) {
  if (level === 1) return { objects: levelOneObjects, clouds: levelOneClouds, duration: LEVEL_TWO_DURATION };
  if (level === 2) return { objects: levelTwoObjects, clouds: levelTwoClouds, duration: LEVEL_TWO_DURATION };
  if (level === 3) return { objects: levelThreeObjects, clouds: levelThreeClouds, duration: LEVEL_THREE_DURATION };
  throw new RangeError(`Unsupported level: ${level}`);
}

function drawCloud(x, y, width, height, color) {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(x, y + height * 0.35, width * 0.48, height * 0.36, 0, 0, Math.PI * 2);
  context.ellipse(x - width * 0.22, y + height * 0.16, width * 0.25, height * 0.38, 0, 0, Math.PI * 2);
  context.ellipse(x + width * 0.08, y, width * 0.31, height * 0.52, 0, 0, Math.PI * 2);
  context.ellipse(x + width * 0.31, y + height * 0.18, width * 0.23, height * 0.33, 0, 0, Math.PI * 2);
  context.fill();
}

function drawScene() {
  const sky = context.createLinearGradient(0, 0, 0, HEIGHT);
  if (currentLevel === 1) {
    sky.addColorStop(0, "#83d0e9");
    sky.addColorStop(1, "#d4f1f3");
  } else if (currentLevel === 2) {
    sky.addColorStop(0, "#7ebcdd");
    sky.addColorStop(0.55, "#b9d8e8");
    sky.addColorStop(1, "#d7d0ed");
  } else {
    sky.addColorStop(0, "#252b55");
    sky.addColorStop(0.58, "#665b91");
    sky.addColorStop(1, "#e29c88");
  }
  context.fillStyle = sky;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  context.fillStyle = currentLevel === 3
    ? "rgba(255, 209, 157, 0.34)"
    : "rgba(255, 246, 202, 0.42)";
  context.beginPath();
  context.arc(820, 90, 48, 0, Math.PI * 2);
  context.fill();

  if (currentLevel === 3) drawLevelThreeStars();

  backgroundClouds.forEach((cloud) => {
    drawCloud(cloud.x, cloud.y, 100 * cloud.size, 44 * cloud.size, "rgba(255, 255, 255, 0.48)");
  });

  drawWalls();
  if (currentLevel > 1) drawGoal();
  drawTargetHeight();
  drawStagePlatforms();
  clouds.forEach(drawHazard);
  floatingObjects.forEach((object) => {
    if (object !== attachedObject) drawFloatingObject(object);
  });
  drawGround();
  drawStartZone();
  drawAttachedConnection();
  drawBalloon();
  drawHelperBalloons();
  if (attachedObject) drawFloatingObject(attachedObject);
}

function drawLevelThreeStars() {
  const stars = [
    [78, 70, 1.5], [185, 140, 1], [302, 65, 1.3], [452, 115, 1.6],
    [590, 52, 1], [722, 150, 1.4], [890, 190, 1], [847, 52, 1.2]
  ];

  context.fillStyle = "rgba(255, 255, 255, 0.78)";
  stars.forEach(([x, y, radius]) => {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  });
}

function drawWalls() {
  const wallWidth = 17;
  const wallColor = currentLevel >= 2 ? "rgba(113, 92, 161, 0.3)" : "rgba(62, 151, 181, 0.24)";

  context.fillStyle = wallColor;
  context.fillRect(0, 0, wallWidth, HEIGHT);
  context.fillRect(WIDTH - wallWidth, 0, wallWidth, HEIGHT);

  context.fillStyle = "rgba(255, 255, 255, 0.62)";
  context.fillRect(wallWidth - 4, 0, 4, HEIGHT);
  context.fillRect(WIDTH - wallWidth, 0, 4, HEIGHT);

  context.save();
  context.setLineDash([5, 9]);
  context.lineWidth = 2;
  context.strokeStyle = "rgba(255, 255, 255, 0.58)";
  context.beginPath();
  context.moveTo(wallWidth / 2, 0);
  context.lineTo(wallWidth / 2, HEIGHT);
  context.moveTo(WIDTH - wallWidth / 2, 0);
  context.lineTo(WIDTH - wallWidth / 2, HEIGHT);
  context.stroke();
  context.restore();
}

function drawGoal() {
  const targetWidth = 150;
  const targetX = WIDTH / 2 - targetWidth / 2;

  context.fillStyle = "rgba(255, 215, 112, 0.18)";
  context.fillRect(targetX, GOAL_Y + 18, targetWidth, 38);
  context.fillStyle = "rgba(255, 255, 255, 0.72)";
  context.fillRect(targetX, GOAL_Y + 18, 3, 38);
  context.fillRect(targetX + targetWidth - 3, GOAL_Y + 18, 3, 38);

  context.save();
  context.setLineDash([6, 6]);
  context.lineWidth = 2;
  context.strokeStyle = "rgba(255, 255, 255, 0.65)";
  context.beginPath();
  context.moveTo(0, GOAL_Y + 45);
  context.lineTo(WIDTH, GOAL_Y + 45);
  context.stroke();
  context.restore();

  // The landing pad is a small golden platform at the top of the course.
  context.fillStyle = "#f4b94f";
  context.beginPath();
  context.roundRect(LANDING_PLATFORM.left, LANDING_PLATFORM.top, LANDING_PLATFORM.width, LANDING_PLATFORM.height, 7);
  context.fill();
  context.fillStyle = "#ffe39b";
  context.beginPath();
  context.roundRect(LANDING_PLATFORM.left + 14, LANDING_PLATFORM.top, LANDING_PLATFORM.width - 28, 4, 3);
  context.fill();

  context.fillStyle = "rgba(40, 91, 105, 0.66)";
  context.font = "700 11px 'DM Sans', sans-serif";
  context.textAlign = "center";
  context.fillText("LAND HERE", WIDTH / 2, GOAL_Y + 4);
}

function getStagePlatforms(time = elapsed) {
  if (currentLevel < 2) return [];

  const goalPlatform = {
    id: "goal-platform",
    left: LANDING_PLATFORM.left,
    top: LANDING_PLATFORM.top,
    width: LANDING_PLATFORM.width,
    height: LANDING_PLATFORM.height,
    moving: false
  };
  if (currentLevel === 3) {
    const levelThreePlatforms = LEVEL_THREE_PLATFORM_TEMPLATES.map((platform) => ({ ...platform, moving: false }));
    return [goalPlatform, ...levelThreePlatforms];
  }

  const movingPlatforms = MOVING_PLATFORM_TEMPLATES.map((platform) => {
    const phase = time * platform.speed + platform.phase;
    return {
      id: platform.id,
      label: platform.label,
      left: platform.x + Math.sin(phase) * platform.rangeX,
      top: platform.y + Math.sin(phase * 0.8) * platform.rangeY,
      width: platform.width,
      height: platform.height,
      color: platform.color,
      moving: true
    };
  });

  return [goalPlatform, ...movingPlatforms];
}

function drawStagePlatforms() {
  if (currentLevel < 2) return;

  getStagePlatforms().forEach((platform) => {
    if (platform.id === "goal-platform") return;

    context.save();
    context.shadowColor = "rgba(54, 72, 108, 0.24)";
    context.shadowBlur = 9;
    context.shadowOffsetY = 4;
    context.fillStyle = platform.color;
    context.beginPath();
    context.roundRect(platform.left, platform.top, platform.width, platform.height, 7);
    context.fill();
    context.shadowColor = "transparent";
    context.shadowBlur = 0;
    context.fillStyle = "rgba(255, 255, 255, 0.62)";
    context.beginPath();
    context.roundRect(platform.left + 9, platform.top + 2, platform.width - 18, 3, 2);
    context.fill();

    context.fillStyle = "rgba(255, 255, 255, 0.78)";
    context.font = "800 8px 'DM Sans', sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(platform.label, platform.left + platform.width / 2, platform.top + 10);
    context.restore();
  });
}

function getTargetY(height) {
  return START_Y - (height / 1000) * (START_Y - GOAL_Y);
}

function drawTargetHeight() {
  floatingObjects.forEach((object) => {
    const y = getTargetY(object.targetHeight);
    const label = `${object.completed ? "DONE" : object.label.toUpperCase()} · ${object.targetHeight} m`;
    const targetColor = object.completed ? "#4ea88d" : object.targetColor;

    context.save();
    context.setLineDash([8, 6]);
    context.strokeStyle = targetColor;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(20, y);
    context.lineTo(WIDTH - 20, y);
    context.stroke();
    context.setLineDash([]);

    context.font = "800 10px 'DM Sans', sans-serif";
    const labelWidth = context.measureText(label).width + 16;
    context.fillStyle = "rgba(250, 255, 246, 0.94)";
    context.beginPath();
    context.roundRect(25, y - 20, labelWidth, 16, 8);
    context.fill();
    context.fillStyle = targetColor;
    context.textAlign = "left";
    context.textBaseline = "middle";
    context.fillText(label, 33, y - 12);
    context.restore();
  });
}

function drawStartZone() {
  const zoneY = HEIGHT - 63;

  context.fillStyle = "rgba(91, 178, 126, 0.22)";
  context.beginPath();
  context.roundRect(WIDTH / 2 - 72, zoneY, 144, 39, 12);
  context.fill();

  context.strokeStyle = "rgba(255, 255, 255, 0.72)";
  context.lineWidth = 2;
  context.setLineDash([5, 4]);
  context.stroke();
  context.setLineDash([]);

  context.fillStyle = "rgba(47, 111, 77, 0.8)";
  context.font = "700 10px 'DM Sans', sans-serif";
  context.textAlign = "center";
  context.fillText("START ZONE", WIDTH / 2, zoneY + 25);
}

function drawHazard(cloud) {
  const drift = Math.sin(elapsed * 1.3 + cloud.phase) * 18;
  const cloudX = cloud.x + drift;
  if (currentLevel === 3) {
    context.save();
    context.shadowColor = "rgba(255, 112, 145, 0.62)";
    context.shadowBlur = 14;
    drawCloud(cloudX, cloud.y, cloud.width, cloud.height, "#a98bcb");
    context.shadowBlur = 0;
    drawCloud(cloudX, cloud.y - 2, cloud.width * 0.82, cloud.height * 0.78, "#d6c1ed");
    context.fillStyle = "#ffd166";
    context.beginPath();
    context.moveTo(cloudX - 5, cloud.y + 3);
    context.lineTo(cloudX + 3, cloud.y + 3);
    context.lineTo(cloudX - 1, cloud.y + 12);
    context.lineTo(cloudX + 7, cloud.y + 12);
    context.lineTo(cloudX - 5, cloud.y + 26);
    context.lineTo(cloudX - 2, cloud.y + 16);
    context.lineTo(cloudX - 9, cloud.y + 16);
    context.closePath();
    context.fill();
    context.restore();
    return;
  }

  drawCloud(cloudX, cloud.y, cloud.width, cloud.height, "#fffdf9");
  drawCloud(cloudX, cloud.y - 2, cloud.width * 0.82, cloud.height * 0.78, "#ffffff");
  context.fillStyle = "rgba(102, 160, 174, 0.45)";
  context.beginPath();
  context.ellipse(cloudX, cloud.y + 17, cloud.width * 0.29, 4, 0, 0, Math.PI * 2);
  context.fill();
}

function drawFloatingObject(object) {
  const position = getObjectPosition(object);

  context.save();
  context.translate(position.x, position.y);

  if (object.type === "star") {
    drawStar(object.size, object.color);
    context.fillStyle = "rgba(255, 255, 255, 0.9)";
    context.beginPath();
    context.arc(-object.size * 0.2, -object.size * 0.3, object.size * 0.11, 0, Math.PI * 2);
    context.fill();
  } else {
    drawGiftBox(object);
  }

  if (object.completed || object === selectedObject || object === attachedObject) {
    const radius = getObjectRadius(object) + 8;
    const label = object.completed
      ? "DELIVERED"
      : object === attachedObject
        ? "ATTACHED"
        : "SELECTED";

    context.strokeStyle = object.completed ? "#4ea88d" : object === attachedObject ? "#ff765f" : "#ffffff";
    context.lineWidth = 2;
    context.setLineDash([4, 3]);
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.stroke();
    context.setLineDash([]);

    context.font = "800 9px 'DM Sans', sans-serif";
    const labelWidth = context.measureText(label).width + 14;
    context.fillStyle = object.completed ? "#4ea88d" : object === attachedObject ? "#ff765f" : "#4d8290";
    context.beginPath();
    context.roundRect(-labelWidth / 2, -radius - 19, labelWidth, 15, 7);
    context.fill();
    context.fillStyle = "#ffffff";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(label, 0, -radius - 11.5);
  }

  context.restore();
}

function drawAttachedConnection() {
  if (!attachedObject) return;

  const position = getObjectPosition(attachedObject);
  const startX = balloon.x + attachmentSide * 9;
  const startY = balloon.y + 48;
  const endX = position.x - attachmentSide * (getObjectRadius(attachedObject) * 0.65);

  context.strokeStyle = "#8b6656";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(startX, startY);
  context.quadraticCurveTo((startX + endX) / 2, startY + 10, endX, position.y);
  context.stroke();
}

function drawHelperBalloons() {
  if (!attachedObject || attachedBalloonCount < 2) return;

  const objectPosition = getObjectPosition(attachedObject);
  const colors = ["#76cbe8", "#b28dff", "#83d4aa"];

  for (let index = 1; index < attachedBalloonCount; index += 1) {
    const side = index % 2 === 1 ? -1 : 1;
    const row = Math.ceil(index / 2) - 1;
    const radius = 17;
    const spread = 45 + row * 22;
    const x = Math.max(radius + 18, Math.min(WIDTH - radius - 18, balloon.x + side * spread));
    const preferredY = balloon.y - 52 - row * 25;
    const y = preferredY > radius + 8 ? preferredY : balloon.y + row * 28;
    const color = colors[(index - 1) % colors.length];

    context.strokeStyle = "rgba(108, 91, 83, 0.8)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x, y + 18);
    context.quadraticCurveTo(x, objectPosition.y - 35, objectPosition.x, objectPosition.y - getObjectRadius(attachedObject));
    context.stroke();

    drawHelperBalloon(x, y, radius, color);
  }
}

function drawHelperBalloon(x, y, radius, color) {
  context.save();
  const gradient = context.createRadialGradient(x - 6, y - 8, 2, x, y, radius + 5);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.25, color);
  gradient.addColorStop(1, color);
  context.fillStyle = gradient;
  context.beginPath();
  context.ellipse(x, y, radius, radius + 5, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "rgba(255, 255, 255, 0.6)";
  context.beginPath();
  context.ellipse(x - 6, y - 7, 3, 6, -0.4, 0, Math.PI * 2);
  context.fill();
  drawBalloonFace(x, y, 0.72);

  context.fillStyle = color;
  context.beginPath();
  context.moveTo(x - 4, y + radius - 2);
  context.lineTo(x + 4, y + radius - 2);
  context.lineTo(x, y + radius + 5);
  context.closePath();
  context.fill();
  context.restore();
}

function getObjectPosition(object) {
  if (object.completed) return { x: object.x, y: object.y };

  if (object === attachedObject) return getAttachedObjectPosition(object, balloon.x, balloon.y);

  return {
    x: object.x,
    y: object.falling ? object.y : object.y + Math.sin(elapsed * 2 + object.phase) * 5
  };
}

function getAttachedObjectPosition(object, balloonX, balloonY) {
  const radius = getObjectRadius(object);
  const offset = balloon.radius + radius + 8;
  const x = Math.max(radius + 18, Math.min(WIDTH - radius - 18, balloonX + attachmentSide * offset));
  return { x, y: balloonY + 35 };
}

function getObjectRadius(object) {
  return object.type === "star" ? object.size : object.size / 2;
}

function drawStar(size, color) {
  context.fillStyle = color;
  context.strokeStyle = "rgba(107, 100, 89, 0.28)";
  context.lineWidth = 2;
  context.lineJoin = "round";
  context.beginPath();

  for (let point = 0; point < 10; point += 1) {
    const radius = point % 2 === 0 ? size : size * 0.48;
    const angle = -Math.PI / 2 + (point * Math.PI) / 5;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (point === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }

  context.closePath();
  context.fill();
  context.stroke();
}

function drawGiftBox(object) {
  const halfSize = object.size / 2;
  const ribbonWidth = Math.max(5, object.size * 0.18);

  context.fillStyle = "rgba(54, 91, 104, 0.18)";
  context.beginPath();
  context.ellipse(2, halfSize + 6, halfSize * 0.8, 4, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = object.color;
  context.strokeStyle = "rgba(68, 87, 97, 0.48)";
  context.lineWidth = 2;
  context.beginPath();
  context.roundRect(-halfSize, -halfSize + 3, object.size, object.size, 5);
  context.fill();
  context.stroke();

  context.fillStyle = object.accent;
  context.fillRect(-ribbonWidth / 2, -halfSize + 3, ribbonWidth, object.size);
  context.fillRect(-halfSize, -ribbonWidth / 2 + 3, object.size, ribbonWidth);

  context.strokeStyle = object.accent;
  context.lineWidth = 3;
  context.beginPath();
  context.ellipse(-4, -halfSize, 5, 4, -0.5, Math.PI, Math.PI * 2);
  context.ellipse(4, -halfSize, 5, 4, 0.5, Math.PI, Math.PI * 2);
  context.stroke();

  context.fillStyle = "#fff8dc";
  context.beginPath();
  context.arc(-5, 3, 1.5, 0, Math.PI * 2);
  context.arc(5, 3, 1.5, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#526774";
  context.lineWidth = 1.5;
  context.beginPath();
  context.arc(0, 6, 4, 0.15, Math.PI - 0.15);
  context.stroke();
}

function drawBalloon() {
  const bob = gameState === "playing" ? Math.sin(elapsed * 5) * 2 : 0;
  const x = balloon.x;
  const y = balloon.y + bob;

  context.save();
  drawBasketSprite(x, y);

  const balloonGradient = context.createRadialGradient(x - 9, y - 10, 2, x, y, 31);
  balloonGradient.addColorStop(0, "#ffc4a5");
  balloonGradient.addColorStop(0.55, "#ff806b");
  balloonGradient.addColorStop(1, "#e75b64");
  context.fillStyle = balloonGradient;
  context.beginPath();
  context.ellipse(x, y, 25, 31, 0, 0, Math.PI * 2);
  context.fill();

  context.save();
  context.beginPath();
  context.ellipse(x, y, 25, 31, 0, 0, Math.PI * 2);
  context.clip();
  context.fillStyle = "rgba(255, 230, 151, 0.7)";
  context.beginPath();
  context.moveTo(x - 3, y - 30);
  context.lineTo(x + 8, y - 30);
  context.lineTo(x + 17, y + 28);
  context.lineTo(x + 8, y + 30);
  context.closePath();
  context.fill();
  context.restore();

  context.fillStyle = "rgba(255, 255, 255, 0.48)";
  context.beginPath();
  context.ellipse(x - 9, y - 10, 4, 9, -0.4, 0, Math.PI * 2);
  context.fill();

  drawBalloonFace(x, y);

  context.fillStyle = "#df665d";
  context.beginPath();
  context.moveTo(x - 5, y + 27);
  context.lineTo(x + 5, y + 27);
  context.lineTo(x, y + 35);
  context.closePath();
  context.fill();

  // A small puff appears while the player is lifting.
  if (keys.lift && gameState === "playing") {
    context.globalAlpha = 0.75;
    drawCloud(x, y + 67, 25, 13, "#ffffff");
  }
  context.restore();
}

function drawBasketSprite(x, y) {
  context.strokeStyle = "#986a58";
  context.lineWidth = 1.7;
  context.beginPath();
  context.moveTo(x - 7, y + 22);
  context.lineTo(x - 5, y + 49);
  context.moveTo(x + 7, y + 22);
  context.lineTo(x + 5, y + 49);
  context.stroke();

  context.fillStyle = "#a96748";
  context.beginPath();
  context.roundRect(x - 12, y + 46, 24, 17, 4);
  context.fill();
  context.strokeStyle = "#f0bd77";
  context.lineWidth = 2;
  context.beginPath();
  context.roundRect(x - 12, y + 46, 24, 17, 4);
  context.stroke();
  context.fillStyle = "#e7a963";
  context.fillRect(x - 10, y + 49, 20, 3);
  context.fillRect(x - 10, y + 56, 20, 2);
  context.fillStyle = "#ffe1a3";
  context.fillRect(x - 3, y + 49, 6, 9);
}

function drawBalloonFace(x, y, scale = 1) {
  context.fillStyle = "#623f49";
  context.beginPath();
  context.arc(x - 7 * scale, y + 2 * scale, 2 * scale, 0, Math.PI * 2);
  context.arc(x + 7 * scale, y + 2 * scale, 2 * scale, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "rgba(255, 224, 179, 0.82)";
  context.beginPath();
  context.ellipse(x - 12 * scale, y + 8 * scale, 3 * scale, 2 * scale, 0, 0, Math.PI * 2);
  context.ellipse(x + 12 * scale, y + 8 * scale, 3 * scale, 2 * scale, 0, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "#623f49";
  context.lineWidth = 1.6 * scale;
  context.beginPath();
  context.arc(x, y + 5 * scale, 5 * scale, 0.15, Math.PI - 0.15);
  context.stroke();
}

function drawGround() {
  context.fillStyle = "#8fc98f";
  context.beginPath();
  context.moveTo(0, HEIGHT - 8);
  context.quadraticCurveTo(WIDTH * 0.22, HEIGHT - 28, WIDTH * 0.45, HEIGHT - 8);
  context.quadraticCurveTo(WIDTH * 0.72, HEIGHT + 3, WIDTH, HEIGHT - 14);
  context.lineTo(WIDTH, HEIGHT);
  context.lineTo(0, HEIGHT);
  context.closePath();
  context.fill();

  context.fillStyle = "#75b87e";
  context.fillRect(0, HEIGHT - 5, WIDTH, 5);
}

function update(deltaTime) {
  if (gameState === "menu" || gameState === "complete" || gameState === "won" || gameState === "lost") {
    updateDisplays();
    return;
  }

  elapsed += deltaTime;
  wind = Math.sin(elapsed * 0.8) * 22;
  clouds.forEach((cloud) => {
    cloud.x += cloud.speed * deltaTime;
    if (cloud.x > WIDTH + cloud.width) cloud.x = -cloud.width;
  });
  updateReleasedObjects(deltaTime);

  if (gameState !== "playing") {
    updateDisplays();
    return;
  }

  if (currentLevel >= 2) {
    remainingTime = Math.max(0, remainingTime - deltaTime);
    if (remainingTime === 0) {
      updateDisplays();
      finishGame(false, "time");
      return;
    }
  }

  const previousBalloonX = balloon.x;
  const previousBalloonY = balloon.y;
  const helperBalloonCount = Math.max(0, attachedBalloonCount - 1);
  const liftForce = keys.lift
    ? BALLOON_LIFT_FORCE + helperBalloonCount * HELPER_BALLOON_LIFT_FORCE
    : 0;
  const gravity = 145;
  const steer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  const payloadMass = attachedObject ? attachedObject.mass : 0;
  const helperMass = helperBalloonCount * 0.18;
  const totalMass = balloon.mass + payloadMass + helperMass;

  balloon.vx += (steer * 260 + wind - balloon.vx * 1.25) * deltaTime;
  balloon.vy += (gravity - liftForce / totalMass - balloon.vy * 0.08) * deltaTime;
  balloon.vy = Math.max(-235, Math.min(205, balloon.vy));
  balloon.x += balloon.vx * deltaTime;
  balloon.y += balloon.vy * deltaTime;

  resolveBalloonWalls();
  balloon.y = Math.max(38, Math.min(START_Y, balloon.y));

  checkCollisions(previousBalloonX, previousBalloonY, deltaTime);
  if (gameState === "playing") checkLevelCompletion();
  updateDisplays();
}

function updateReleasedObjects(deltaTime) {
  const gravity = 145;
  const previousPlatforms = getStagePlatforms(elapsed - deltaTime);
  const currentPlatforms = getStagePlatforms();

  floatingObjects.forEach((object) => {
    if (object.completed || object === attachedObject) return;

    const previousX = object.x;
    const previousY = object.falling ? object.y : getObjectPosition(object).y;
    if (!object.falling) {
      resolveObjectCloudCollisions(object);
      return;
    }

    if (carryObjectWithPlatform(object, deltaTime, previousPlatforms, currentPlatforms)) {
      resolveObjectEnvironment(object, previousX, previousY, previousPlatforms, currentPlatforms, deltaTime);
      return;
    }

    object.vx += wind * 0.025 * deltaTime;
    object.vx *= Math.pow(0.96, deltaTime * 60);
    object.vy += (gravity - object.vy * 0.05) * deltaTime;
    object.x += object.vx * deltaTime;
    object.y += object.vy * deltaTime;

    resolveObjectEnvironment(object, previousX, previousY, previousPlatforms, currentPlatforms, deltaTime);
  });

  resolveObjectCollisions();
}

function carryObjectWithPlatform(object, deltaTime, previousPlatforms, currentPlatforms) {
  if (!object.platformId) return false;
  if (deltaTime <= 0) return false;

  const previous = previousPlatforms.find((platform) => platform.id === object.platformId);
  const current = currentPlatforms.find((platform) => platform.id === object.platformId);
  if (!previous || !current) {
    object.platformId = null;
    return false;
  }

  const radius = getObjectRadius(object);
  const localX = object.x - previous.left;
  if (localX + radius < 0 || localX - radius > previous.width) {
    object.platformId = null;
    return false;
  }

  const deltaX = current.left - previous.left;
  const deltaY = current.top - previous.top;
  object.x += deltaX;
  object.y = current.top - radius;
  object.vx = deltaX / deltaTime;
  object.vy = deltaY / deltaTime;
  return true;
}

function resolveObjectEnvironment(
  object,
  previousX,
  previousY,
  previousPlatforms = getStagePlatforms(),
  currentPlatforms = getStagePlatforms(),
  deltaTime = 0
) {
  const radius = getObjectRadius(object);
  const leftEdge = radius + 18;
  const rightEdge = WIDTH - radius - 18;
  const topEdge = radius + 6;

  if (object.x < leftEdge) {
    object.x = leftEdge;
    object.vx = Math.abs(object.vx) * 0.35;
  } else if (object.x > rightEdge) {
    object.x = rightEdge;
    object.vx = -Math.abs(object.vx) * 0.35;
  }

  if (object.y < topEdge) {
    object.y = topEdge;
    object.vy = Math.abs(object.vy) * 0.3;
  }

  currentPlatforms.forEach((platform) => {
    const previousPlatform = previousPlatforms.find((item) => item.id === platform.id) || platform;
    resolvePlatformCollision(object, previousX, previousY, radius, platform, previousPlatform, deltaTime);
  });

  if (resolveObjectCloudCollisions(object)) return;

  const floorY = getFloorYAt(object.x);
  if (object.y + radius > floorY) {
    object.y = floorY - radius;
    object.vy = object.vy > 55 ? -object.vy * 0.22 : 0;
    object.vx *= 0.7;
    if (Math.abs(object.vx) < 3) object.vx = 0;
  }
}

function resolvePlatformCollision(
  body,
  previousX,
  previousY,
  radius,
  platform,
  previousPlatform,
  deltaTime = 0,
  canRide = true
) {
  const platformRight = platform.left + platform.width;
  const platformBottom = platform.top + platform.height;
  const previousPlatformBottom = previousPlatform.top + previousPlatform.height;
  const previousRelativeX = previousX - previousPlatform.left;
  const relativeX = body.x - platform.left;
  const relativeY = body.y - platform.top;
  const previousRelativeY = previousY - previousPlatform.top;
  const overlapsPlatformX = Math.min(previousRelativeX, relativeX) + radius >= 0
    && Math.max(previousRelativeX, relativeX) - radius <= platform.width;

  if (!overlapsPlatformX) {
    if (body.platformId === platform.id) body.platformId = null;
    return false;
  }

  const relativeDeltaY = relativeY - previousRelativeY;
  const crossedTop = previousRelativeY + radius <= 0
    && relativeY + radius >= 0
    && relativeDeltaY > 0;
  const crossedBottom = previousRelativeY - radius >= previousPlatform.height
    && relativeY - radius <= platform.height
    && relativeDeltaY < 0;
  let normalX = 0;
  let normalY = 0;
  let penetration = 0;

  if (crossedTop) {
    body.y = platform.top - radius;
    normalY = -1;
  } else if (crossedBottom) {
    body.y = platformBottom + radius;
    normalY = 1;
  } else {
    const overlapsPlatformY = Math.min(previousRelativeY, relativeY) + radius >= 0
      && Math.max(previousRelativeY, relativeY) - radius <= platform.height;
    const crossedLeft = overlapsPlatformY
      && previousRelativeX + radius <= 0
      && relativeX + radius > 0
      && relativeX - previousRelativeX > 0;
    const crossedRight = overlapsPlatformY
      && previousRelativeX - radius >= previousPlatform.width
      && relativeX - radius < platform.width
      && relativeX - previousRelativeX < 0;

    if (crossedLeft) {
      body.x = platform.left - radius;
      normalX = -1;
    } else if (crossedRight) {
      body.x = platformRight + radius;
      normalX = 1;
    } else {
      const nearestX = Math.max(platform.left, Math.min(platformRight, body.x));
      const nearestY = Math.max(platform.top, Math.min(platformBottom, body.y));
      const dx = body.x - nearestX;
      const dy = body.y - nearestY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance >= radius) return false;

      if (distance > 0) {
        normalX = dx / distance;
        normalY = dy / distance;
        penetration = radius - distance;
      } else {
        const edges = [
          { distance: body.y - platform.top, x: 0, y: -1 },
          { distance: platformBottom - body.y, x: 0, y: 1 },
          { distance: body.x - platform.left, x: -1, y: 0 },
          { distance: platformRight - body.x, x: 1, y: 0 }
        ];
        edges.sort((first, second) => first.distance - second.distance);
        normalX = edges[0].x;
        normalY = edges[0].y;
        penetration = radius + edges[0].distance;
      }

      body.x += normalX * (penetration + 0.1);
      body.y += normalY * (penetration + 0.1);
    }
  }

  const platformVelocityX = deltaTime > 0
    ? (platform.left - previousPlatform.left) / deltaTime
    : 0;
  const platformVelocityY = deltaTime > 0
    ? (platform.top - previousPlatform.top) / deltaTime
    : 0;
  const relativeVelocity = (body.vx - platformVelocityX) * normalX
    + (body.vy - platformVelocityY) * normalY;
  const canSettle = canRide && normalY === -1 && relativeVelocity >= -55;

  if (canSettle) {
    body.platformId = platform.id;
    body.vx = platformVelocityX;
    body.vy = platformVelocityY;
  } else {
    body.platformId = null;
    if (relativeVelocity < 0) {
      const impulse = 1.25 * relativeVelocity;
      body.vx -= impulse * normalX;
      body.vy -= impulse * normalY;
    }
  }
  return true;
}

function resolveObjectCloudCollisions(object) {
  const radius = getObjectRadius(object);
  const position = getObjectPosition(object);

  for (const cloud of clouds) {
    const cloudX = cloud.x + Math.sin(elapsed * 1.3 + cloud.phase) * 18;
    const radiusX = cloud.width * 0.36 + radius * 0.65;
    const radiusY = cloud.height * 0.42 + radius * 0.72;
    const dx = position.x - cloudX;
    const dy = position.y - cloud.y;
    const normalizedDistance = Math.sqrt((dx * dx) / (radiusX * radiusX) + (dy * dy) / (radiusY * radiusY));

    if (normalizedDistance < 1) {
      resetObjectAfterHazard(object);
      return true;
    }
  }

  return false;
}

function findSafeObjectSpawn(object) {
  const radius = getObjectRadius(object);
  const resetsBalloon = attachedObject === object;
  const fallbackX = WIDTH * 0.35;
  const fallbackY = Math.min(START_Y - radius - 8, getFloorYAt(fallbackX) - radius - 8);
  const candidates = [
    { x: object.spawnX, y: object.spawnY },
    { x: object.spawnX, y: object.spawnY - 48 },
    { x: object.spawnX - 60, y: object.spawnY },
    { x: object.spawnX + 60, y: object.spawnY },
    { x: object.spawnX, y: object.spawnY - 96 },
    { x: fallbackX, y: fallbackY },
    { x: WIDTH * 0.25, y: fallbackY },
    { x: WIDTH * 0.7, y: fallbackY },
    { x: WIDTH * 0.8, y: fallbackY }
  ];

  for (const candidate of candidates) {
    if (isSafeObjectSpawn(object, candidate.x, candidate.y, resetsBalloon)) return candidate;
  }

  throw new Error(`No safe reset position found for ${object.label}.`);
}

function isSafeObjectSpawn(object, x, y, resetsBalloon) {
  const radius = getObjectRadius(object);
  const bob = Math.sin(elapsed * 2 + object.spawnPhase) * 5;
  const positionY = y + bob;
  const floorY = getFloorYAt(x);
  if (x - radius < 18 || x + radius > WIDTH - 18 || positionY - radius < 6 || positionY + radius > floorY) return false;

  const balloonX = resetsBalloon ? WIDTH / 2 : balloon.x;
  const balloonY = resetsBalloon ? START_Y : balloon.y;
  const balloonDistanceX = x - balloonX;
  const balloonDistanceY = positionY - balloonY;
  const balloonClearance = radius + balloon.radius;
  if (balloonDistanceX * balloonDistanceX + balloonDistanceY * balloonDistanceY < balloonClearance * balloonClearance) return false;

  for (const platform of getStagePlatforms()) {
    const nearestX = Math.max(platform.left, Math.min(platform.left + platform.width, x));
    const nearestY = Math.max(platform.top, Math.min(platform.top + platform.height, positionY));
    const dx = x - nearestX;
    const dy = positionY - nearestY;
    if (dx * dx + dy * dy < radius * radius) return false;
  }

  for (const cloud of clouds) {
    const cloudX = cloud.x + Math.sin(elapsed * 1.3 + cloud.phase) * 18;
    const radiusX = cloud.width * 0.36 + radius * 0.65;
    const radiusY = cloud.height * 0.42 + radius * 0.72;
    const dx = x - cloudX;
    const dy = positionY - cloud.y;
    if ((dx * dx) / (radiusX * radiusX) + (dy * dy) / (radiusY * radiusY) < 1) return false;
  }

  for (const other of floatingObjects) {
    if (other === object) continue;
    const otherPosition = getObjectPosition(other);
    const minimumDistance = radius + getObjectRadius(other);
    const dx = x - otherPosition.x;
    const dy = positionY - otherPosition.y;
    if (dx * dx + dy * dy < minimumDistance * minimumDistance) return false;
  }

  return true;
}

function resetBalloonToStart() {
  balloon.x = WIDTH / 2;
  balloon.y = START_Y;
  balloon.vx = 0;
  balloon.vy = 0;
}

function resetObjectAfterHazard(object) {
  const safeSpawn = findSafeObjectSpawn(object);
  const wasAttached = attachedObject === object;
  object.x = safeSpawn.x;
  object.y = safeSpawn.y;
  object.phase = object.spawnPhase;
  object.falling = false;
  object.completed = false;
  object.vx = 0;
  object.vy = 0;
  object.platformId = null;

  if (wasAttached) {
    balloonsRemaining = Math.min(BALLOON_STOCK, balloonsRemaining + attachedBalloonCount);
    attachedObject = null;
    attachedBalloonCount = 0;
    selectedObject = object;
    resetBalloonToStart();
    attachmentSide = object.x < balloon.x ? -1 : 1;
  }

  updateAttachmentControls();
  objectStatus.textContent = `${object.label} hit a moving hazard and was reset to a safe position.`;
  updateDisplays();
}

function getFloorYAt(x) {
  const middleX = WIDTH * 0.45;
  let startX;
  let controlX;
  let endX;
  let startY;
  let controlY;
  let endY;

  if (x <= middleX) {
    startX = 0;
    controlX = WIDTH * 0.22;
    endX = middleX;
    startY = HEIGHT - 8;
    controlY = HEIGHT - 28;
    endY = HEIGHT - 8;
  } else {
    startX = middleX;
    controlX = WIDTH * 0.72;
    endX = WIDTH;
    startY = HEIGHT - 8;
    controlY = HEIGHT + 3;
    endY = HEIGHT - 14;
  }

  let low = 0;
  let high = 1;
  let amount = 0.5;

  for (let step = 0; step < 12; step += 1) {
    amount = (low + high) / 2;
    const inverse = 1 - amount;
    const curveX = inverse * inverse * startX
      + 2 * inverse * amount * controlX
      + amount * amount * endX;

    if (curveX < x) low = amount;
    else high = amount;
  }

  const inverse = 1 - amount;
  return inverse * inverse * startY
    + 2 * inverse * amount * controlY
    + amount * amount * endY;
}

function resolveObjectCollisions() {
  for (let firstIndex = 0; firstIndex < floatingObjects.length; firstIndex += 1) {
    const first = floatingObjects[firstIndex];
    for (let secondIndex = firstIndex + 1; secondIndex < floatingObjects.length; secondIndex += 1) {
      const second = floatingObjects[secondIndex];
      const firstMoves = first.falling && first !== attachedObject;
      const secondMoves = second.falling && second !== attachedObject;

      if (!firstMoves && !secondMoves) continue;

      const firstPosition = getObjectPosition(first);
      const secondPosition = getObjectPosition(second);
      let dx = secondPosition.x - firstPosition.x;
      let dy = secondPosition.y - firstPosition.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      const minimumDistance = getObjectRadius(first) + getObjectRadius(second);

      if (distance >= minimumDistance) continue;
      if (distance === 0) {
        dx = 0;
        dy = 1;
        distance = 1;
      }

      const normalX = dx / distance;
      const normalY = dy / distance;
      const firstInverseMass = firstMoves ? 1 / first.mass : 0;
      const secondInverseMass = secondMoves ? 1 / second.mass : 0;
      const inverseMassTotal = firstInverseMass + secondInverseMass;
      const overlap = minimumDistance - distance + 0.1;
      const firstPreviousX = first.x;
      const firstPreviousY = first.y;
      const secondPreviousX = second.x;
      const secondPreviousY = second.y;

      if (firstMoves) {
        first.platformId = null;
        first.x -= normalX * overlap * (firstInverseMass / inverseMassTotal);
        first.y -= normalY * overlap * (firstInverseMass / inverseMassTotal);
      }
      if (secondMoves) {
        second.platformId = null;
        second.x += normalX * overlap * (secondInverseMass / inverseMassTotal);
        second.y += normalY * overlap * (secondInverseMass / inverseMassTotal);
      }

      const relativeVelocity = (second.vx - first.vx) * normalX
        + (second.vy - first.vy) * normalY;

      if (relativeVelocity < 0) {
        const impulse = -(1 + 0.2) * relativeVelocity / inverseMassTotal;
        if (firstMoves) {
          first.vx -= impulse * firstInverseMass * normalX;
          first.vy -= impulse * firstInverseMass * normalY;
        }
        if (secondMoves) {
          second.vx += impulse * secondInverseMass * normalX;
          second.vy += impulse * secondInverseMass * normalY;
        }
      }

      if (firstMoves) resolveObjectEnvironment(first, firstPreviousX, firstPreviousY);
      if (secondMoves) resolveObjectEnvironment(second, secondPreviousX, secondPreviousY);
    }
  }
}

function resolveBalloonWalls() {
  const wallEdge = 34;

  if (balloon.x < wallEdge) {
    balloon.x = wallEdge;
    balloon.vx = Math.abs(balloon.vx) * 0.3;
  } else if (balloon.x > WIDTH - wallEdge) {
    balloon.x = WIDTH - wallEdge;
    balloon.vx = -Math.abs(balloon.vx) * 0.3;
  }
}

function resolveBalloonPlatformCollisions(previousBalloonX, previousBalloonY, deltaTime) {
  const previousPlatforms = getStagePlatforms(elapsed - deltaTime);
  const currentPlatforms = getStagePlatforms();

  currentPlatforms.forEach((platform) => {
    if (!platform.moving && !platform.blocksBalloon) return;
    const previousPlatform = previousPlatforms.find((item) => item.id === platform.id) || platform;

    resolvePlatformCollision(
      balloon,
      previousBalloonX,
      previousBalloonY,
      balloon.radius,
      platform,
      previousPlatform,
      deltaTime,
      false
    );
    resolveBalloonWalls();
    balloon.y = Math.max(38, Math.min(START_Y, balloon.y));

    if (!attachedObject) return;

    const previousObjectPosition = getAttachedObjectPosition(attachedObject, previousBalloonX, previousBalloonY);
    const currentObjectPosition = getObjectPosition(attachedObject);
    const objectBody = {
      ...currentObjectPosition,
      vx: balloon.vx,
      vy: balloon.vy,
      platformId: null
    };
    const objectContact = resolvePlatformCollision(
      objectBody,
      previousObjectPosition.x,
      previousObjectPosition.y,
      getObjectRadius(attachedObject),
      platform,
      previousPlatform,
      deltaTime,
      false
    );

    if (objectContact) {
      balloon.x += objectBody.x - currentObjectPosition.x;
      balloon.y += objectBody.y - currentObjectPosition.y;
      balloon.vx = objectBody.vx;
      balloon.vy = objectBody.vy;
      resolveBalloonWalls();
      balloon.y = Math.max(38, Math.min(START_Y, balloon.y));
    }
  });
}

function checkCollisions(previousBalloonX = balloon.x, previousBalloonY = balloon.y, deltaTime = 0) {
  for (const cloud of clouds) {
    const cloudX = cloud.x + Math.sin(elapsed * 1.3 + cloud.phase) * 18;
    const dx = balloon.x - cloudX;
    const dy = balloon.y - cloud.y;
    const hitWidth = cloud.width * 0.36 + balloon.radius * 0.65;
    const hitHeight = cloud.height * 0.42 + balloon.radius * 0.72;
    const attachedPosition = attachedObject ? getObjectPosition(attachedObject) : null;
    const attachedRadius = attachedObject ? getObjectRadius(attachedObject) : 0;
    const attachedHitWidth = cloud.width * 0.36 + attachedRadius * 0.65;
    const attachedHitHeight = cloud.height * 0.42 + attachedRadius * 0.72;
    const attachedDx = attachedPosition ? attachedPosition.x - cloudX : Infinity;
    const attachedDy = attachedPosition ? attachedPosition.y - cloud.y : Infinity;

    const balloonHitsCloud = (dx * dx) / (hitWidth * hitWidth) + (dy * dy) / (hitHeight * hitHeight) < 1;
    const attachedObjectHitsCloud = attachedPosition
      && (attachedDx * attachedDx) / (attachedHitWidth * attachedHitWidth)
        + (attachedDy * attachedDy) / (attachedHitHeight * attachedHitHeight) < 1;

    if (balloonHitsCloud || attachedObjectHitsCloud) {
      if (attachedObject) {
        resetObjectAfterHazard(attachedObject);
      } else {
        resetBalloonToStart();
        objectStatus.textContent = "The balloon hit a moving hazard and returned to the launch area.";
        updateDisplays();
      }
      return;
    }
  }

  resolveBalloonPlatformCollisions(previousBalloonX, previousBalloonY, deltaTime);
  resolveBalloonObjectCollisions();

  const inLandingZone = Math.abs(balloon.x - WIDTH / 2) < 75;
  if (balloon.y <= GOAL_Y + 35 && inLandingZone && balloon.vy < 65) {
    balloon.y = GOAL_Y + 35;
    balloon.vy = Math.max(0, balloon.vy);
  }

  if (balloon.y <= 38 && !inLandingZone) {
    balloon.y = 39;
    balloon.vy = Math.max(20, balloon.vy);
  }

  if (balloon.y >= START_Y && balloon.vy > 100) {
    if (!waitingForNextObject) finishGame(false);
  }
}

function resolveBalloonObjectCollisions() {
  for (const object of floatingObjects) {
    if (object === attachedObject) continue;

    const position = getObjectPosition(object);
    let dx = balloon.x - position.x;
    let dy = balloon.y - position.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    const minimumDistance = balloon.radius + getObjectRadius(object);

    if (distance >= minimumDistance) continue;
    if (distance === 0) {
      dx = 1;
      dy = 0;
      distance = 1;
    }

    const normalX = dx / distance;
    const normalY = dy / distance;
    const previousX = object.x;
    const previousY = object.y;
    const objectMoves = object.falling;
    const balloonInverseMass = 1 / balloon.mass;
    const objectInverseMass = objectMoves ? 1 / object.mass : 0;
    const inverseMassTotal = balloonInverseMass + objectInverseMass;
    const relativeVelocity = (balloon.vx - object.vx) * normalX
      + (balloon.vy - object.vy) * normalY;
    const overlap = minimumDistance - distance + 0.1;

    balloon.x += normalX * overlap * (balloonInverseMass / inverseMassTotal);
    balloon.y += normalY * overlap * (balloonInverseMass / inverseMassTotal);

    if (objectMoves) {
      object.platformId = null;
      object.x -= normalX * overlap * (objectInverseMass / inverseMassTotal);
      object.y -= normalY * overlap * (objectInverseMass / inverseMassTotal);
    }

    if (relativeVelocity < 0) {
      const impulse = -(1 + 0.25) * relativeVelocity / inverseMassTotal;
      balloon.vx += impulse * balloonInverseMass * normalX;
      balloon.vy += impulse * balloonInverseMass * normalY;

      if (objectMoves) {
        object.vx -= impulse * objectInverseMass * normalX;
        object.vy -= impulse * objectInverseMass * normalY;
      }
    }

    resolveBalloonWalls();
    if (objectMoves) resolveObjectEnvironment(object, previousX, previousY);
  }
}

function updateDisplays() {
  const progress = Math.max(0, Math.min(1, (START_Y - balloon.y) / (START_Y - GOAL_Y)));
  const altitude = getHeightAtY(balloon.y);
  const totalSeconds = Math.ceil(remainingTime);
  altitudeDisplay.textContent = `${altitude} m`;
  scoreDisplay.textContent = score.toLocaleString();
  const activeObject = attachedObject || selectedObject;
  objectHeightDisplay.textContent = activeObject
    ? `${getHeightAtY(getObjectPosition(activeObject).y)} m`
    : "—";
  progressFill.style.width = `${Math.round(progress * 100)}%`;
  windDisplay.textContent = wind > 4 ? "→" : wind < -4 ? "←" : "↔";
  timerStat.hidden = currentLevel < 2;
  levelTimerDisplay.textContent = `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, "0")}`;
  timerStat.classList.toggle("timer-warning", currentLevel >= 2 && totalSeconds <= 10);
  updateTargetHeightDisplay();
}

function getHeightAtY(y) {
  const progress = Math.max(0, Math.min(1, (START_Y - y) / (START_Y - GOAL_Y)));
  return Math.round(progress * 1000);
}

function updateLevelInfo() {
  if (currentLevel === 1) {
    levelBadge.textContent = "Level 1 · Easy lift";
    levelName.textContent = "LEVEL 1 · LOW-HAZARD ROOM";
    levelDescription.textContent = "Choose an object, attach a balloon, and lift it to its colored target line.";
  } else if (currentLevel === 2) {
    levelBadge.textContent = "Level 2 · Heavy lift";
    levelName.textContent = "LEVEL 2 · HEAVY LIFT";
    levelDescription.textContent = "Lift each weighted object to its colored target. Use extra balloons for heavier objects.";
  } else {
    levelBadge.textContent = "Level 3 · Cloud rush";
    levelName.textContent = "LEVEL 3 · CLOUD RUSH";
    levelDescription.textContent = "Lift all three objects through faster clouds before time runs out.";
  }
  updateTargetHeightDisplay();
  updateObjectProgress();
}

function updateTargetHeightDisplay() {
  const activeObject = attachedObject || selectedObject;
  targetHeightDisplay.textContent = levelCompleted
    ? "All targets complete"
    : activeObject
      ? `${activeObject.label} target: ${activeObject.targetHeight} m`
      : "Select an object for its target";
}

function updateObjectProgress() {
  const completedCount = floatingObjects.filter((object) => object.completed).length;
  const summary = document.createElement("span");
  summary.className = "object-progress-summary";
  summary.textContent = `Targets reached: ${completedCount}/${floatingObjects.length}`;

  const list = document.createElement("ul");
  list.className = "object-progress-list";
  floatingObjects.forEach((object) => {
    const item = document.createElement("li");
    item.className = object.completed
      ? "object-progress-item is-complete"
      : "object-progress-item";

    const label = document.createElement("span");
    label.textContent = object.label;
    const target = document.createElement("span");
    target.textContent = `Target ${object.targetHeight} m`;
    const status = document.createElement("span");
    status.className = "object-progress-state";
    status.textContent = object.completed ? "Done" : "Waiting";

    item.append(label, target, status);
    list.append(item);
  });

  objectProgressDisplay.replaceChildren(summary, list);
}

function checkLevelCompletion() {
  if (levelCompleted || floatingObjects.length === 0) return;

  let completedAnotherObject = false;
  floatingObjects.forEach((object) => {
    if (object.completed) return;

    const position = getObjectPosition(object);
    const targetY = getTargetY(object.targetHeight);
    if (position.y > targetY) return;

    object.x = position.x;
    object.y = targetY;
    object.falling = false;
    object.completed = true;
    const deliveryKey = `${currentLevel}:${object.label}`;
    if (!scoredDeliveries.has(deliveryKey)) {
      score += SCORE_PER_DELIVERY;
      scoredDeliveries.add(deliveryKey);
    }
    object.vx = 0;
    object.vy = 0;
    object.platformId = null;
    if (selectedObject === object) selectedObject = null;

    if (attachedObject === object) {
      attachedObject = null;
      attachedBalloonCount = 0;
      waitingForNextObject = true;
      balloon.x = WIDTH / 2;
      balloon.y = START_Y;
      balloon.vx = 0;
      balloon.vy = 0;
    } else if (!attachedObject) {
      waitingForNextObject = true;
    }
    completedAnotherObject = true;
  });

  if (completedAnotherObject) {
    updateAttachmentControls();
    updateObjectProgress();
    updateDisplays();
  }

  if (!floatingObjects.every((object) => object.completed)) return;

  levelCompleted = true;
  gameState = "complete";
  completedLevels.add(currentLevel);
  highestUnlockedLevel = Math.min(3, Math.max(highestUnlockedLevel, currentLevel + 1));
  waitingForNextObject = false;
  keys.left = false;
  keys.right = false;
  keys.lift = false;
  updateAttachmentControls();

  if (currentLevel === 1) {
    showMessage(
      "🏅",
      "You win! Level 1 complete.",
      "Every object reached its target. Level 2 starts automatically in a few seconds.",
      "Continue to Level 2",
      "continue",
      "Main menu",
      "main-menu"
    );
    scheduleAutomaticAdvance(2);
  } else if (currentLevel === 2) {
    showMessage(
      "🏆",
      "You win! Level 2 complete.",
      "All three objects reached their target heights. Level 3 starts automatically in a few seconds.",
      "Continue to Level 3",
      "continue-level-3",
      "Main menu",
      "main-menu"
    );
    scheduleAutomaticAdvance(3);
  } else {
    showMessage(
      "🏆",
      "All three levels complete!",
      `Every object reached its target. Total score: ${score.toLocaleString()} · Levels completed: ${completedLevels.size}/3.`,
      "Restart game",
      "restart-game",
      "Replay Level 3",
      "replay-level"
    );
  }
}

function loadLevel(level) {
  const config = getLevelConfig(level);
  cancelAutomaticAdvance();
  currentLevel = level;
  remainingTime = config.duration;
  balloonsRemaining = BALLOON_STOCK;
  floatingObjects = makeLevelObjects(config.objects);
  clouds = makeLevelClouds(config.clouds);
  balloon.x = WIDTH / 2;
  balloon.y = START_Y;
  balloon.vx = 0;
  balloon.vy = 0;
  selectedObject = null;
  attachedObject = null;
  attachedBalloonCount = 0;
  attachmentSide = 1;
  keys.left = false;
  keys.right = false;
  keys.lift = false;
  elapsed = 0;
  levelCompleted = false;
  waitingForNextObject = false;
  gameState = "ready";
  menuReturnState = null;
  mainMenuPanel.hidden = true;
  updateLevelInfo();
  updateDisplays();
  updateAttachmentControls();

  showMessage(
    "🎈",
    level === 1 ? "Ready to rise?" : `Level ${level} ready!`,
    level === 1
      ? "Use your 4 balloons wisely to lift all three objects to their targets: 300 m, 450 m, and 600 m."
      : level === 2
        ? "Use your 4 balloons to deliver all three objects, avoid moving platforms, and beat the 60-second timer."
        : "Use two balloons for the heavy sky crate, then guide all three objects to their targets before time runs out.",
    "Start challenge"
  );
}

function findObjectAt(x, y) {
  for (let index = floatingObjects.length - 1; index >= 0; index -= 1) {
    const object = floatingObjects[index];
    if (object.completed) continue;

    const position = getObjectPosition(object);
    const hitRadius = getObjectRadius(object) + 10;
    const dx = x - position.x;
    const dy = y - position.y;

    if (dx * dx + dy * dy <= hitRadius * hitRadius) return object;
  }

  return null;
}

function updateAttachmentControls() {
  balloonsRemainingDisplay.textContent = balloonsRemaining;
  updateTargetHeightDisplay();
  const canManageBalloons = gameState === "ready" || gameState === "playing";

  if (attachedObject) {
    const balloonWord = attachedBalloonCount === 1 ? "balloon" : "balloons";
    objectStatus.textContent = `${attachedObject.label} (${attachedObject.mass} wt) · ${attachedBalloonCount} ${balloonWord} lifting. Hold Space to rise.`;
    attachmentButton.textContent = balloonsRemaining === 0
      ? "No balloons left"
      : attachedBalloonCount < MAX_ATTACHED_BALLOONS
        ? `Add balloon (${attachedBalloonCount}/${MAX_ATTACHED_BALLOONS})`
        : `Max balloons (${MAX_ATTACHED_BALLOONS})`;
    attachmentButton.disabled = !canManageBalloons
      || balloonsRemaining === 0
      || attachedBalloonCount >= MAX_ATTACHED_BALLOONS;
    releaseButton.hidden = false;
    releaseButton.disabled = !canManageBalloons;
  } else if (selectedObject) {
    objectStatus.textContent = balloonsRemaining > 0
      ? `Selected ${selectedObject.label} (${selectedObject.mass} wt), target ${selectedObject.targetHeight} m. Attach a balloon.`
      : `No balloons remain to attach to the ${selectedObject.label}.`;
    attachmentButton.textContent = balloonsRemaining > 0 ? "Attach balloon" : "No balloons left";
    attachmentButton.disabled = !canManageBalloons || balloonsRemaining === 0;
    releaseButton.hidden = true;
  } else {
    objectStatus.textContent = levelCompleted
      ? "Every object reached its target."
      : balloonsRemaining > 0
        ? "Click an unfinished object to select and lift it individually."
        : "No balloons remain. Retry the level to refill your supply.";
    attachmentButton.textContent = "Attach balloon";
    attachmentButton.disabled = true;
    releaseButton.hidden = true;
  }
}

function releaseAttachedObject() {
  if (!attachedObject) return;

  const position = getObjectPosition(attachedObject);
  attachedObject.x = position.x;
  attachedObject.y = position.y;
  attachedObject.phase = 0;
  attachedObject.falling = true;
  attachedObject.vx = balloon.vx * 0.45;
  attachedObject.vy = Math.max(0, balloon.vy * 0.25);
  attachedObject.platformId = null;
  selectedObject = attachedObject;
  attachedObject = null;
  attachedBalloonCount = 0;
  updateAttachmentControls();

  if (gameState === "ready") {
    showMessage("🎈", "Balloon released", "Select an object and attach it, or start the challenge when you’re ready.", "Start challenge");
  }
}

function showMessage(
  icon,
  title,
  text,
  buttonText,
  action = "start",
  secondaryText = "",
  secondaryAction = ""
) {
  messageIcon.textContent = icon;
  messageTitle.textContent = title;
  messageText.textContent = text;
  startButton.innerHTML = `${buttonText} <span aria-hidden="true">↗</span>`;
  startButton.dataset.action = action;
  secondaryButton.textContent = secondaryText;
  secondaryButton.dataset.action = secondaryAction;
  secondaryButton.hidden = !secondaryText;
  messagePanel.hidden = false;
}

function finishGame(won, reason = "hazard") {
  cancelAutomaticAdvance();
  gameState = won ? "won" : "lost";
  keys.left = false;
  keys.right = false;
  keys.lift = false;

  if (won) {
    showMessage(
      "🏆",
      "You win!",
      "A perfect landing on the golden pad. Ready for another flight?",
      "Replay level",
      "replay-level",
      "Main menu",
      "main-menu"
    );
  } else if (reason === "time") {
    showMessage(
      "⏰",
      "You lose — time's up!",
      `The Level ${currentLevel} countdown reached zero. Try again and deliver every object faster!`,
      `Retry Level ${currentLevel}`,
      "replay-level",
      "Main menu",
      "main-menu"
    );
  } else {
    showMessage(
      "💨",
      "You lose — cloud bump!",
      "A gentle lift and a little steering will get you there. Give it another go!",
      `Retry Level ${currentLevel}`,
      "replay-level",
      "Main menu",
      "main-menu"
    );
  }
  updateAttachmentControls();
  updateDisplays();
}

function startGame() {
  cancelAutomaticAdvance();
  balloon.x = WIDTH / 2;
  balloon.y = START_Y;
  balloon.vx = 0;
  balloon.vy = 0;
  elapsed = 0;
  const config = getLevelConfig(currentLevel);
  remainingTime = config.duration;
  clouds = makeLevelClouds(config.clouds);
  keys.left = false;
  keys.right = false;
  keys.lift = false;
  gameState = "playing";
  mainMenuPanel.hidden = true;
  messagePanel.hidden = true;
  updateDisplays();
}

function cancelAutomaticAdvance() {
  if (autoAdvanceTimeout !== null) {
    window.clearTimeout(autoAdvanceTimeout);
    autoAdvanceTimeout = null;
  }
}

function scheduleAutomaticAdvance(nextLevel) {
  cancelAutomaticAdvance();
  autoAdvanceTimeout = window.setTimeout(() => {
    autoAdvanceTimeout = null;
    if (gameState === "complete" && currentLevel + 1 === nextLevel) {
      loadLevel(nextLevel);
    }
  }, 4000);
}

function restartGame() {
  cancelAutomaticAdvance();
  score = 0;
  completedLevels.clear();
  scoredDeliveries.clear();
  highestUnlockedLevel = 1;
  loadLevel(1);
}

function openMainMenu(initial = false) {
  if (gameState === "menu") return;

  cancelAutomaticAdvance();
  menuReturnState = initial ? null : gameState;
  keys.left = false;
  keys.right = false;
  keys.lift = false;
  gameState = "menu";
  messagePanel.hidden = true;
  mainMenuPanel.hidden = false;
  levelSelect.hidden = true;
  updateAttachmentControls();
  updateMainMenu();
}

function updateMainMenu() {
  mainMenuSummary.textContent =
    `Score ${score.toLocaleString()} · Levels completed ${completedLevels.size}/3 · Level ${highestUnlockedLevel} unlocked`;

  if (menuReturnState === null) {
    menuPrimaryButton.textContent = "Start game";
    menuPrimaryButton.dataset.action = "new-game";
    menuRestartButton.hidden = true;
  } else if (menuReturnState === "playing") {
    menuPrimaryButton.textContent = "Resume challenge";
    menuPrimaryButton.dataset.action = "resume";
    menuRestartButton.hidden = false;
  } else if (menuReturnState === "ready") {
    menuPrimaryButton.textContent = `Return to Level ${currentLevel}`;
    menuPrimaryButton.dataset.action = "resume";
    menuRestartButton.hidden = false;
  } else if (menuReturnState === "complete" && currentLevel < 3) {
    menuPrimaryButton.textContent = `Continue to Level ${currentLevel + 1}`;
    menuPrimaryButton.dataset.action = "advance";
    menuRestartButton.hidden = false;
  } else {
    menuPrimaryButton.textContent = "Return to results";
    menuPrimaryButton.dataset.action = "resume";
    menuRestartButton.hidden = false;
  }

  levelSelectToggle.textContent = levelSelect.hidden ? "Choose level" : "Hide levels";
  document.querySelectorAll("[data-level-select]").forEach((button) => {
    const level = Number(button.dataset.levelSelect);
    const status = button.querySelector(".level-select-status");
    button.disabled = level > highestUnlockedLevel;
    status.textContent = completedLevels.has(level)
      ? "Complete"
      : level <= highestUnlockedLevel
        ? "Unlocked"
        : "Locked";
  });
}

function closeMainMenu() {
  if (menuReturnState === null) return;

  gameState = menuReturnState;
  menuReturnState = null;
  mainMenuPanel.hidden = true;
  messagePanel.hidden = gameState === "playing";
  updateDisplays();
  updateAttachmentControls();
}

function handleMessageAction(action) {
  if (action === "continue") {
    loadLevel(2);
  } else if (action === "continue-level-3") {
    loadLevel(3);
  } else if (action === "replay" || action === "replay-level") {
    loadLevel(currentLevel);
  } else if (action === "restart-game") {
    restartGame();
  } else if (action === "main-menu") {
    openMainMenu();
  } else {
    startGame();
  }
}

function handleMenuAction() {
  const action = menuPrimaryButton.dataset.action;
  if (action === "new-game") {
    restartGame();
  } else if (action === "advance") {
    loadLevel(currentLevel + 1);
  } else {
    closeMainMenu();
  }
}

function gameLoop(timestamp) {
  const deltaTime = Math.min((timestamp - lastTime) / 1000 || 0, 0.033);
  lastTime = timestamp;
  update(deltaTime);
  drawScene();
  animationFrame = requestAnimationFrame(gameLoop);
}

function setKey(key, isPressed) {
  if (gameState !== "playing") return;
  if (key === "ArrowLeft" || key.toLowerCase() === "a") keys.left = isPressed;
  if (key === "ArrowRight" || key.toLowerCase() === "d") keys.right = isPressed;
  if (key === " " || key === "ArrowUp" || key.toLowerCase() === "w") keys.lift = isPressed;
}

document.addEventListener("keydown", (event) => {
  if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) event.preventDefault();
  setKey(event.key, true);
});

document.addEventListener("keyup", (event) => {
  setKey(event.key, false);
});

startButton.addEventListener("click", () => {
  handleMessageAction(startButton.dataset.action);
});

secondaryButton.addEventListener("click", () => {
  handleMessageAction(secondaryButton.dataset.action);
});

mainMenuButton.addEventListener("click", () => openMainMenu());
menuPrimaryButton.addEventListener("click", handleMenuAction);
menuRestartButton.addEventListener("click", restartGame);
levelSelectToggle.addEventListener("click", () => {
  levelSelect.hidden = !levelSelect.hidden;
  updateMainMenu();
});

document.querySelectorAll("[data-level-select]").forEach((button) => {
  button.addEventListener("click", () => {
    const level = Number(button.dataset.levelSelect);
    if (level > highestUnlockedLevel) return;
    loadLevel(level);
  });
});

canvas.addEventListener("click", (event) => {
  if (gameState !== "ready" && gameState !== "playing") return;
  const bounds = canvas.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * WIDTH;
  const y = ((event.clientY - bounds.top) / bounds.height) * HEIGHT;
  const clickedObject = findObjectAt(x, y);

  if (attachedObject) {
    selectedObject = attachedObject;
  } else {
    selectedObject = clickedObject;
    if (selectedObject) {
      attachmentSide = selectedObject.x < balloon.x ? -1 : 1;
    }
  }

  updateAttachmentControls();
});

canvas.addEventListener("pointermove", (event) => {
  const bounds = canvas.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * WIDTH;
  const y = ((event.clientY - bounds.top) / bounds.height) * HEIGHT;
  canvas.style.cursor = findObjectAt(x, y) ? "pointer" : "default";
});

attachmentButton.addEventListener("click", () => {
  if (balloonsRemaining === 0) {
    updateAttachmentControls();
    return;
  }

  if (attachedObject) {
    if (attachedBalloonCount < MAX_ATTACHED_BALLOONS) {
      attachedBalloonCount += 1;
      balloonsRemaining -= 1;
      if (gameState === "ready") {
        const balloonWord = attachedBalloonCount === 1 ? "balloon" : "balloons";
        showMessage("🎈", `${attachedBalloonCount} ${balloonWord} attached!`, "Extra balloons provide more lift for heavier objects. Start when you’re ready.", "Start challenge");
      }
      updateAttachmentControls();
    }
    return;
  }

  if (!selectedObject) return;

  attachedObject = selectedObject;
  attachedBalloonCount = 1;
  balloonsRemaining -= 1;
  waitingForNextObject = false;
  attachedObject.falling = false;
  attachedObject.vx = 0;
  attachedObject.vy = 0;
  attachedObject.platformId = null;
  attachmentSide = selectedObject.x < balloon.x ? -1 : 1;
  if (gameState === "ready") {
    showMessage("🎈", "Balloon attached!", "Add extra balloons for more lifting power. Start the challenge when you’re ready.", "Start challenge");
  }
  updateAttachmentControls();
});

releaseButton.addEventListener("click", releaseAttachedObject);

document.querySelectorAll("[data-control]").forEach((button) => {
  const control = button.dataset.control;
  const press = (event) => {
    event.preventDefault();
    if (gameState === "ready") startGame();
    if (gameState !== "playing") return;
    keys[control] = true;
  };
  const release = () => {
    keys[control] = false;
  };

  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
});

updateDisplays();
updateLevelInfo();
updateAttachmentControls();
openMainMenu(true);
animationFrame = requestAnimationFrame(gameLoop);
