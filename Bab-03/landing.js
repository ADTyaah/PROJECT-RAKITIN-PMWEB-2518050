// Rakitin - interaksi DOM dan Toast/Snackbar (JavaScript murni)
document.addEventListener("DOMContentLoaded", () => {
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message, type = "success") {
        if (!toast) return;
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
    }

    // DOM 1: ubah teks deskripsi saat tombol sapaan diklik.
    const greetingButton = document.getElementById("greetingToggle");
    const heroDescription = document.getElementById("heroDescription");
    let friendlyGreeting = false;
    greetingButton?.addEventListener("click", () => {
        friendlyGreeting = !friendlyGreeting;
        heroDescription.textContent = friendlyGreeting
            ? "Hai! Temukan alat yang kamu butuhkan, pesan dengan mudah, dan gunakan tanpa harus membeli."
            : "Sewa berbagai perlengkapan untuk acara, tugas, proyek, dan kebutuhan sehari-hari tanpa harus membeli.";
        greetingButton.textContent = friendlyGreeting ? "Kembalikan Sapaan" : "Ubah Sapaan";
        showToast("Teks halaman berhasil diperbarui.");
    });

    // DOM 2: filter kartu layanan berdasarkan kata kunci.
    const searchInput = document.getElementById("serviceSearch");
    const cards = [...document.querySelectorAll("#serviceCards .card")];
    const searchFeedback = document.getElementById("searchFeedback");
    searchInput?.addEventListener("input", () => {
        const query = searchInput.value.trim().toLocaleLowerCase("id");
        let visibleCount = 0;
        cards.forEach(card => {
            const matches = card.textContent.toLocaleLowerCase("id").includes(query);
            card.hidden = !matches;
            if (matches) visibleCount++;
        });
        searchFeedback.textContent = visibleCount
            ? `Menampilkan ${visibleCount} layanan.`
            : "Layanan tidak ditemukan. Coba kata kunci lain.";
    });

    // DOM 3: tambahkan tombol pesan ke setiap kartu menggunakan createElement().
    cards.forEach(card => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "card-book-button";
        button.textContent = "Pesan layanan";
        button.addEventListener("click", () => {
            const serviceName = card.querySelector("h3")?.textContent || "layanan";
            showToast(`${serviceName} dipilih. Silakan login untuk melanjutkan.`);
        });
        card.appendChild(button);
    });

    // DOM tambahan: ganti tema halaman.
    const themeButton = document.getElementById("themeToggle");
    themeButton?.addEventListener("click", () => {
        const enabled = document.body.classList.toggle("dark-mode");
        themeButton.textContent = enabled ? "Mode Terang" : "Mode Gelap";
        themeButton.setAttribute("aria-pressed", String(enabled));
        showToast(enabled ? "Mode gelap diaktifkan." : "Mode terang diaktifkan.");
    });
});
