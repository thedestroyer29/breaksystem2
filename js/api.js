const BASE_URL = ""; 

const ApiService = {
    async submitScore(playerName, score) {

        if (score > (localStorage.getItem('mazeTopScore') || 0)) {
            localStorage.setItem('mazeTopScore', score);
        }

        if (!BASE_URL) return console.log("Mode Lokal: Skor tersimpan di browser.");

        try {
            const response = await fetch(`${BASE_URL}/submit-score`, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: playerName,
                    score: score,
                    timestamp: new Date().toISOString()
                })
            });
            return await response.json();
        } catch (error) {
            console.error("Gagal Mengirim Score ke API:", error);
        }
    },

    async getTopScores() {
        if (!BASE_URL) {
            return [{ username: "Anda (Lokal)", score: localStorage.getItem('mazeTopScore') || 0 }];
        }

        try {
            const response = await fetch(`${BASE_URL}/leaderboard`);
            return await response.json(); 
        } catch (error) {
            console.error("Gagal Mengambil data API:", error);
            return [];
        }
    }

};


document.getElementById('btn-leaderboard').onclick = async function() {
    const modal = document.getElementById('leaderboard-modal');
    const tbody = document.getElementById('leaderboard-body');
    modal.style.display = 'block';
    
    const scores = await ApiService.getTopScores();
    tbody.innerHTML = scores.map((s, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${s.username}</td>
            <td>${s.score}</td>
            <td>-</td>
        </tr>
    `).join('');
};