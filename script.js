// ── Demo Simulation ──
function runDemoSimulation() {
    const steps = [
        document.getElementById('p-step-1'),
        document.getElementById('p-step-2'),
        document.getElementById('p-step-3'),
    ];
    const professorMsg = document.getElementById('demo-msg-2');
    const typewriterEl = document.getElementById('typewriter-text');

    const responseText =
        "Excellent question! So, in quicksort, partitioning is the heart of the algorithm. " +
        "Think of it like this — you pick a pivot element, say the last element of the array. " +
        "Then you walk through the array with two pointers. One pointer tracks where the next " +
        "\"small\" element should go, and the other scans left to right. Whenever you find an " +
        "element smaller than the pivot, you swap it to the left side. After one full pass, " +
        "the pivot ends up exactly in its correct sorted position. Everything to its left is " +
        "smaller, everything to its right is larger. That's the beauty of it — one partition " +
        "call places one element perfectly. Then you recurse on both halves.";

    let stepIndex = 0;

    function activateStep() {
        if (stepIndex >= steps.length) {
            setTimeout(() => {
                professorMsg.classList.add('visible');
                typewriterEffect(typewriterEl, responseText, 18);
            }, 400);
            return;
        }
        const step = steps[stepIndex];
        step.classList.add('active');
        setTimeout(() => {
            step.classList.add('done');
            step.classList.remove('active');
            stepIndex++;
            setTimeout(activateStep, 300);
        }, 1000);
    }
    activateStep();
}

function typewriterEffect(element, text, speed) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

const demoSection = document.getElementById('demo');
let demoTriggered = false;
const demoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !demoTriggered) {
            demoTriggered = true;
            setTimeout(runDemoSimulation, 500);
        }
    });
}, { threshold: 0.3 });
if (demoSection) demoObserver.observe(demoSection);