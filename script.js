    const originalConsoleLog = console.log;
    const helloWorld = "Hello, world tang ina mo";
    const logOutput = document.getElementById('logOutput');
    const logOutputElement = document.getElementById('logOutput');

    console.log = function (...args) {
        originalConsoleLog.apply(console, args);

        const message = args.map(arg => {
            if (typeof arg === 'object' && arg !== null) {
                try {
                    return JSON.stringify(arg, null, 2);
                } catch (e) {
                    return String(arg);
                }
            }
            return String(arg);
        }).join(' ');

        const logEntry = document.createElement('div');
        logEntry.textContent = message;
        logOutputElement.appendChild(logEntry);
    };

console.log();



document.getElementById('helloWorld').innerText = 'Hello, World!';
document.getElementById('logOutput').innerHTML = `Okay ${logEntry}`;


