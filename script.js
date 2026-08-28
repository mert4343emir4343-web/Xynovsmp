function copyIP() {
    const ipText = "XynovSmp.aternos.me";
    navigator.clipboard.writeText(ipText).then(() => {
        // Show Toast
        const toast = document.getElementById('toast');
        toast.classList.add('show');

        // Button feedback
        const btn = document.querySelector('.ip-copy-btn');
        if (btn) {
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Kopyalandı!';
            btn.style.background = '#22c55e';
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '#4f46e5';
            }, 2500);
        }

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }).catch(err => {
        console.error('Kopyalama başarısız:', err);
    });
}

// Simulated Live Player Count / API simulation for ultra professional feel
document.addEventListener("DOMContentLoaded", () => {
    const playerCounterEl = document.getElementById("live-player-count");
    if (playerCounterEl) {
        // Simulated online players between 12 and 19 out of 20 slots
        const simulatedPlayers = Math.floor(Math.random() * 8) + 12;
        playerCounterEl.textContent = `Aktif Oyuncular: ${simulatedPlayers} / 20`;
    }
});
