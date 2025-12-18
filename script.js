const winElements = document.querySelectorAll('.window');
const hpFill = document.querySelector('.hp-fill');
const stFill = document.querySelector('.st-fill');
const loreBox = document.getElementById('lore-box');
const loreText = document.getElementById('lore-text');
const bonfireSnd = document.getElementById('bonfire-snd');

let highestZ = 10;
let health = 85;
let stamina = 40;
let bonfirePlayed = false;

// SOUND LOGIC: Play on first interaction
const playBonfire = () => {
    if (bonfireSnd && !bonfirePlayed) {
        bonfireSnd.volume = 0.3;
        bonfireSnd.play().catch(() => {
        });
        bonfirePlayed = true;
        
        // Remove the listener so it never tries to play again
        document.removeEventListener('mousedown', playBonfire); 
    }
};
document.addEventListener('mousedown', playBonfire);

// COIN TOSS MECHANIC
function flipCoin(choice) {
    const coinTossWin = document.getElementById('coin-toss-window');
    const result = Math.random() < 0.5 ? 'heads' : 'tails';
    
    if (choice === result) {
        alert("Luck is on your side... for now.");
        coinTossWin.style.display = 'none';
    } else {
        takeDamage(100); // Instant death
    }
}

// Trigger the coin toss
const ritualLink = document.querySelector('a[data-lore*="Rituals"]');
if (ritualLink) {
    ritualLink.addEventListener('click', (e) => {
        e.preventDefault();
        const win = document.getElementById('coin-toss-window');
        win.style.display = 'block';
        win.style.zIndex = ++highestZ;
    });
}

// UNIFIED DRAGGABLE LOGIC
winElements.forEach(win => {
    const titleBar = win.querySelector('.title-bar');
    
    win.addEventListener('mousedown', () => {
        win.style.zIndex = ++highestZ;
    });

    if (titleBar) {
        titleBar.onmousedown = function(e) {
            if (e.target.tagName === 'BUTTON') return;
            e.stopPropagation();
            
            useStamina(5);
            
            let shiftX = e.clientX - win.getBoundingClientRect().left;
            let shiftY = e.clientY - win.getBoundingClientRect().top;

            function moveAt(pageX, pageY) {
                win.style.left = pageX - shiftX + 'px';
                win.style.top = pageY - shiftY + 'px';
            }

            function onMouseMove(event) {
                moveAt(event.pageX, event.pageY);
            }

            document.addEventListener('mousemove', onMouseMove);

            document.onmouseup = function() {
                document.removeEventListener('mousemove', onMouseMove);
                document.onmouseup = null;
            };
        };
        titleBar.ondragstart = () => false;
    }
});

function useStamina(amount) {
    stamina = Math.max(0, stamina - amount);
    stFill.style.width = stamina + '%';
}

function takeDamage(amount) {
    health = Math.max(0, health - amount);
    hpFill.style.width = health + '%';
    if (health <= 0) {
        document.getElementById('death-screen').style.display = 'flex';
        setTimeout(() => location.reload(), 5000);
    }
}

// LORE HOVER
document.querySelectorAll('[data-lore]').forEach(item => {
    item.onmouseenter = (e) => {
        loreBox.style.display = 'block';
        loreText.innerText = e.target.getAttribute('data-lore');
    };
    item.onmouseleave = () => {
        loreBox.style.display = 'none';
    };
});

// INITIAL EFFECTS
document.addEventListener('DOMContentLoaded', () => {
    const fog = document.getElementById('fog-wall');
    const bonfireSnd = document.getElementById('bonfire-snd');
    
    setTimeout(() => {
        if (fog) {
            // 1. Start the visual fade
            fog.classList.add('fog-dissipate');
            
            // 2. Play the sound (it will only play once now)
            if (bonfireSnd) {
                bonfireSnd.volume = 0.3;
                bonfireSnd.play().catch(error => {
                    console.log("Playback blocked by browser until user interaction.");
                });
            }
            
            // 3. Remove the fog element from the DOM after it's invisible
            setTimeout(() => {
                fog.style.display = 'none';
            }, 2500); 
        }
    }, 1000);
});

// Function to handle window focus (Polish)
function focusWindow(activeWin) {
    document.querySelectorAll('.window').forEach(win => {
        win.classList.remove('active-window');
    });
    activeWin.classList.add('active-window');
    activeWin.style.zIndex = ++highestZ;
}

// Update your UNIFIED DRAGGABLE LOGIC
winElements.forEach(win => {
    const titleBar = win.querySelector('.title-bar');
    
    // Fix: Highlight window on click
    win.addEventListener('mousedown', () => {
        focusWindow(win);
    });

    if (titleBar) {
        titleBar.onmousedown = function(e) {
            if (e.target.tagName === 'BUTTON') return;
            e.stopPropagation();
            
            focusWindow(win); // Ensure it's focused when starting drag
            useStamina(5);
            
            let shiftX = e.clientX - win.getBoundingClientRect().left;
            let shiftY = e.clientY - win.getBoundingClientRect().top;

            function moveAt(pageX, pageY) {
                win.style.left = pageX - shiftX + 'px';
                win.style.top = pageY - shiftY + 'px';
            }

            function onMouseMove(event) {
                moveAt(event.pageX, event.pageY);
            }

            document.addEventListener('mousemove', onMouseMove);

            document.onmouseup = function() {
                document.removeEventListener('mousemove', onMouseMove);
                document.onmouseup = null;
            };
        };
        titleBar.ondragstart = () => false;
    }
});


