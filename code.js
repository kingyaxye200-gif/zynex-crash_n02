// ZYNEX CORE LOGIC

const CONFIG = {
    adminUser: "admin", // Default username
    adminPass: "123456", // Default password
    serverUrl: "https://api.zynex-hack.com/v1/crash" // Placeholder for real API
};

let isLoggedIn = false;

function log(message) {
    const consoleLog = document.getElementById('console-log');
    if (consoleLog) {
        const time = new Date().toLocaleTimeString();
        consoleLog.innerHTML += `> [${time}] ${message}<br>`;
        consoleLog.scrollTop = consoleLog.scrollHeight;
    }
}

function attemptLogin() {
    const userId = document.getElementById('user-id').value;
    const passCode = document.getElementById('pass-code').value;
    const msgDiv = document.getElementById('login-msg');

    if (!userId || !passCode) {
        msgDiv.innerText = "ID AND PASSWORD REQUIRED";
        msgDiv.style.color = "red";
        return;
    }

    msgDiv.innerText = "VERIFYING CREDENTIALS...";
    msgDiv.style.color = "#00ff41";

    setTimeout(() => {
        // Simple check (For real app, this goes to server)
        if (userId === CONFIG.adminUser && passCode === CONFIG.adminPass) {
            msgDiv.innerText = "ACCESS GRANTED";
            document.getElementById('login-screen').classList.remove('active');
            document.getElementById('app-screen').classList.add('active');
            isLoggedIn = true;
            log("User authenticated.");
            log("Connected to 1xBet Crash Node.");
        } else {
            msgDiv.innerText = "INVALID CREDENTIALS";
            msgDiv.style.color = "red";
        }
    }, 1500);
}

async function startHack() {
    if (!isLoggedIn) return;
    
    const btn = document.getElementById('hack-btn');
    const resultDisplay = document.getElementById('result');
    const statusText = document.getElementById('prediction-text');
    
    btn.disabled = true;
    btn.innerText = "ANALYZING HISTORY...";
    resultDisplay.style.color = "#fff";
    resultDisplay.innerText = "CALCULATING...";
    statusText.innerText = "FETCHING NEXT ROUND DATA...";
    
    log("Requesting round data from server...");
    
    await delay(2000);
    log("Analyzing patterns...");
    await delay(1500);
    log("Target acquired.");
    
    // Generate Result (Simulating Real API Data)
    const minMultiplier = 1.10;
    const maxMultiplier = 15.00;
    const randomMultiplier = (Math.random() * (maxMultiplier - minMultiplier) + minMultiplier).toFixed(2);
    
    resultDisplay.innerText = `${randomMultiplier}×`;
    resultDisplay.style.color = "#00ff41";
    statusText.innerText = "PREDICTION CONFIRMED";
    btn.innerText = "HACK COMPLETE";
    log(`Next Round Target: ${randomMultiplier}x`);
    
    setTimeout(() => {
        btn.disabled = false;
        btn.innerText = "INITIATE PREDICTION";
        resultDisplay.style.color = "#fff";
        resultDisplay.innerText = "--.--×";
        statusText.innerText = "WAITING FOR ROUND...";
    }, 6000);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

log("ZYNEX Core Loaded.");