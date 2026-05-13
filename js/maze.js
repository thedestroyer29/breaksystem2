function generateMaze(rows, cols) {
    let isValid = false;
    while (!isValid) {
        
        mazeLayout = []; 
        for (let y = 0; y < rows; y++) {
            let row = [];
            for (let x = 0; x < cols; x++) {
               
                let wallChance = Math.min(0.2 + (level * 0.02), 0.4);
                row.push(Math.random() < wallChance ? 1 : 0);
            }
            mazeLayout.push(row);
        }
        
        playerPos = { x: 0, y: 0 };
        mazeLayout[0][0] = 2; 
        mazeLayout[rows - 1][cols - 1] = 3; 
        
        if (mazeLayout[0][1] !== undefined) mazeLayout[0][1] = 0;
        if (mazeLayout[1] !== undefined) mazeLayout[1][0] = 0;
        
        isValid = isPathAvailable(rows, cols);
    }
}

function isPathAvailable(rows, cols) {
    let queue = [{ x: 0, y: 0 }];
    let visited = new Set(["0,0"]);
    while (queue.length > 0) {
        let { x, y } = queue.shift();
        if (x === cols - 1 && y === rows - 1) return true;
        const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (let [dx, dy] of dirs) {
            let nx = x + dx, ny = y + dy;
            let key = `${nx},${ny}`;
            if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && mazeLayout[ny][nx] !== 1 && !visited.has(key)) {
                visited.add(key);
                queue.push({ x: nx, y: ny });
            }
        }
    }
    return false;
}