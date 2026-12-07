# 🎈 Balloon Lift – 2D Game

## 📌 Project Overview

Balloon Lift (`Balloon Lift Challenge`) is a 2D browser-based game developed using HTML5, CSS3, and JavaScript. In this game, players use balloon lift mechanics to attach balloons to objects, lift them, and move them to specific target heights. The game focuses on object interaction, timing, precision, and problem-solving.

## 🎯 Game Objectives

- Use balloons to lift objects.
- Move objects to the required target heights.
- Understand and control balloon lift mechanics (attaching multiple balloons for heavier objects).
- Overcome obstacles and environmental challenges (wind, drifting clouds, moving platforms, and gates).
- Complete all level objectives across 3 levels.

## 🕹️ Game Features

- Interactive 2D gameplay on HTML5 Canvas (`960 × 540`).
- Balloon-based object lifting mechanics (select objects, attach up to 4 balloons, and release them when needed).
- Multiple challenging levels:
  - **Level 1 · Easy lift**: Low-hazard room with light, tiny, and medium objects.
  - **Level 2 · Heavy lift**: Timed 60-second challenge with heavier cargo, moving platforms (`SLIDE`, `LIFT`), and a landing pad.
  - **Level 3 · Cloud rush**: Timed 45-second night sky course with static gates/ledges and faster storm clouds.
- Static and moving obstacles (drifting cloud hazards, moving platforms, and barrier gates).
- Object interaction, mass-based lift physics, and collision detection.
- Live HUD tracking altitude, score, climb progress, timer, wind direction, balloons left, and object height, plus a Main Menu with level selection.
- Increasing difficulty across levels, along with keyboard and touch controls.

## 🛠️ Technologies Used

- HTML5 – Game structure and Canvas (`index.html`).
- CSS3 – Game design, layout, and responsive styling (`balloon.css`).
- JavaScript – Game logic, physics, levels, and interactions (`balloon.js`).
- HTML5 Canvas – 2D graphics and animations.

## 📂 Project Structure

```text
Balloon-Lift/
│
├── index.html
├── balloon.css
├── balloon.js
└── README.md
```

## 🎮 How to Play

1. Open the game in your browser and click **Start game** from the main menu.
2. Click an object (box or star) on the canvas to select it, then click **Attach balloon** (add extra balloons for heavier objects).
3. Click **Start challenge** and use the keyboard controls to move and lift:
   - `←` / `→` or `A` / `D` – Steer horizontally
   - `SPACE` / `↑` / `W` – Activate balloon lift
   - Touch buttons are also available on screen.
4. Lift each object to its colored target height line (and reach the landing pad in higher levels).
5. Avoid drifting cloud hazards and navigate around platforms and gates.
6. Deliver all objects in the level to progress and unlock the next level.

## 🚀 How to Run the Game

1. Download or clone the repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html`.
4. Right-click and select **Open with Live Server** (or open `index.html` directly in your browser).
5. Play the game in your browser.

## 📚 Learning Outcomes

- Understanding HTML5 Canvas rendering and animation loops (`requestAnimationFrame`).
- Implementing JavaScript game logic, state management, and physics.
- Creating object movement, wind drift, and smooth animations.
- Learning 2D collision detection with platforms, walls, gates, and cloud hazards.
- Developing interactive gameplay with mouse, keyboard, and touch inputs.
- Designing multiple progressive game levels with a live HUD.

## 🏁 Conclusion

Balloon Lift is an interactive 2D game that demonstrates the use of HTML, CSS, and JavaScript in game development. It provides an engaging experience through balloon-based object lifting challenges while helping develop programming, logical thinking, and problem-solving skills.

**Developed using HTML5, CSS3, and JavaScript.**
