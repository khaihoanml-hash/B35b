// Thời gian ban đầu: 10 phút = 600 giây
const INITIAL_TIME = 10 * 60;

let remainingTime = INITIAL_TIME;
let countdownInterval = null;

// Lấy các phần tử HTML
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const status = document.getElementById("status");

// Hiển thị thời gian theo định dạng MM:SS
function updateDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    const formattedTime =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    timerDisplay.textContent = formattedTime;

    // Nếu còn dưới 1 phút thì bật hiệu ứng cảnh báo
    if (remainingTime < 60 && remainingTime > 0) {
        timerDisplay.classList.add("warning");
    } else {
        timerDisplay.classList.remove("warning");
    }
}

// Dừng interval nếu đang chạy
function stopCountdown() {
    if (countdownInterval !== null) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
}

// Bắt đầu đếm ngược
function startCountdown() {

    // Tránh tạo nhiều interval cùng lúc
    if (countdownInterval !== null) {
        return;
    }

    if (remainingTime <= 0) {
        return;
    }

    status.textContent = "Đồng hồ đang chạy...";

    countdownInterval = setInterval(function() {

        remainingTime--;

        updateDisplay();

        // Khi hết thời gian
        if (remainingTime <= 0) {
            stopCountdown();

            remainingTime = 0;
            updateDisplay();

            status.textContent = "Đã hết thời gian!";

            alert("HẾT GIỜ! Đồng hồ đếm ngược đã kết thúc.");
        }

    }, 1000);
}

// Tạm dừng
function pauseCountdown() {
    stopCountdown();
    status.textContent = "Đồng hồ đã tạm dừng.";
}

// Đặt lại về 10 phút
function resetCountdown() {
    stopCountdown();

    remainingTime = INITIAL_TIME;

    updateDisplay();

    status.textContent = "Đồng hồ đã được đặt lại.";
}

// Gắn sự kiện cho các nút
startBtn.addEventListener("click", startCountdown);

pauseBtn.addEventListener("click", pauseCountdown);

resetBtn.addEventListener("click", resetCountdown);

// Hiển thị thời gian ban đầu
updateDisplay();