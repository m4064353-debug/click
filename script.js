let score = 0;             
        let timeLeft = 60;        
        let gameInterval = null;   
        
        const timeInput = document.getElementById("time-input");
        const startBtn = document.getElementById("start-btn");
        let isGameActive = false;  
        const setupRow = document.getElementById("setup-row");
        const presetRow = document.getElementById("preset-row");
        const statsBar = document.getElementById("stats-bar");
        const scoreDisplay = document.getElementById("score-display");
        const timerDisplay = document.getElementById("timer-display");
        const gameBoard = document.getElementById("game-board");
        const resultOverlay = document.getElementById("result-overlay");
        const finalScore = document.getElementById("final-score");

        function setTimePreset(seconds) {
            timeInput.value = seconds;
        }

        function startGame() {
            let enteredTime = parseInt(timeInput.value);
            if (isNaN(enteredTime) || enteredTime <= 0) {
                alert("Пожалуйста, введите корректное время в секундах!");
                return;
            }

            score = 0;
            timeLeft = enteredTime;
            isGameActive = true;

            scoreDisplay.textContent = score;
            timerDisplay.textContent = timeLeft;

            setupRow.classList.add("hidden");
            presetRow.classList.add("hidden");
            startBtn.classList.add("hidden");
            statsBar.classList.remove("hidden");
            resultOverlay.classList.add("hidden");

            clearTargetBoxes();

            gameInterval = setInterval(function() {
                timeLeft--;
                timerDisplay.textContent = timeLeft;

                if (timeLeft <= 0) {
                    endGame();
                }
            }, 1000);

            spawnTargetBox();
        }

        function spawnTargetBox() {
            
            if (!isGameActive) return;

            clearTargetBoxes();

            let box = document.createElement("div");
            box.className = "target-box";

            
            let size = Math.floor(Math.random() * 31) + 25;
            box.style.width = size + "px";
            box.style.height = size + "px";

            
            let maxX = gameBoard.clientWidth - size;
            let maxY = gameBoard.clientHeight - size;

            let randomX = Math.floor(Math.random() * maxX);
            let randomY = Math.floor(Math.random() * maxY);

            box.style.left = randomX + "px";
            box.style.top = randomY + "px";

            box.onclick = function() {
                if (!isGameActive) return;

              
                score++;
                scoreDisplay.textContent = score;
                spawnTargetBox();
            };

           
            gameBoard.appendChild(box);
        }

        function clearTargetBoxes() {
            let boxes = gameBoard.getElementsByClassName("target-box");
            while (boxes.length > 0) {
                boxes[0].remove();
            }
        }
        function endGame() {
            isGameActive = false;
            clearInterval(gameInterval); 
            clearTargetBoxes();         
            finalScore.textContent = score;
            resultOverlay.classList.remove("hidden");
        }

        function resetGame() {
            resultOverlay.classList.add("hidden");
            statsBar.classList.add("hidden");
            
            setupRow.classList.remove("hidden");
            presetRow.classList.remove("hidden");
            startBtn.classList.remove("hidden");
        }