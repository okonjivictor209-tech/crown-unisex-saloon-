document.addEventListener('DOMContentLoaded', () => {
    // Structural DOM Element Selectors
    const loginForm = document.getElementById('login-form');
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-application');
    const logoutBtn = document.getElementById('logout-btn');
    const serviceCards = document.querySelectorAll('.service-card');
    const totalPriceDisplay = document.getElementById('total-price');
    const payButton = document.getElementById('pay-button');

    // OPay Interface DOM Selectors
    const opayModal = document.getElementById('opay-modal');
    const closeOpay = document.getElementById('close-opay');
    const opayBillAmount = document.getElementById('opay-bill-amount');
    const opayServiceName = document.getElementById('opay-service-name');
    const receiptUpload = document.getElementById('receipt-upload');
    const dropZone = document.getElementById('drop-zone');
    const fileNameFeedback = document.getElementById('file-name-feedback');
    const confirmPaymentBtn = document.getElementById('confirm-payment-btn');

    let selectedPrice = 0;
    let selectedTitle = "";

    // 1. Simulating Secure Screen Authentication Flow
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        loginScreen.classList.add('hidden');
        mainApp.classList.remove('hidden');
        window.scrollTo(0, 0);
    });

    logoutBtn.addEventListener('click', () => {
        mainApp.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        resetSelection();
    });

    // 2. Interactive Selection Logic Engine
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            if(card.classList.contains('selected')) {
                card.classList.remove('selected');
                selectedPrice = 0;
                selectedTitle = "";
            } else {
                serviceCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedPrice = parseInt(card.getAttribute('data-price'));
                selectedTitle = card.getAttribute('data-title');
            }
            updateCheckoutUI();
        });
    });

    function updateCheckoutUI() {
        totalPriceDisplay.textContent = `₦${selectedPrice.toLocaleString()}`;
        if(selectedPrice > 0) {
            payButton.classList.remove('disabled');
            payButton.removeAttribute('disabled');
        } else {
            payButton.classList.add('disabled');
            payButton.setAttribute('disabled', 'true');
        }
    }

    function resetSelection() {
        serviceCards.forEach(c => c.classList.remove('selected'));
        selectedPrice = 0;
        selectedTitle = "";
        updateCheckoutUI();
        resetUploadState();
    }

    // 3. OPay Terminal Modal Window Core Triggers
    payButton.addEventListener('click', () => {
        if(selectedPrice === 0) return;
        
        // Feed real-time card data straight down into the OPay modal
        opayBillAmount.textContent = `₦${selectedPrice.toLocaleString()}.00`;
        opayServiceName.textContent = selectedTitle;
        
        // Reveal terminal view
        opayModal.classList.remove('hidden');
    });

    closeOpay.addEventListener('click', () => {
        opayModal.classList.add('hidden');
        resetUploadState();
    });

    // 4. File Verification Drag/Drop & File Input Validation System
    receiptUpload.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            handleUploadedFile(e.target.files[0]);
        }
    });

    // Visual Drag Interventions
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
        }, false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if(files.length > 0) {
            receiptUpload.files = files; // Sync data
            handleUploadedFile(files[0]);
        }
    });

    function handleUploadedFile(file) {
        // Truncate naming configurations for short UI presentations
        let name = file.name;
        if(name.length > 25) {
            name = name.substring(0, 22) + "...";
        }
        fileNameFeedback.textContent = `✓ Attached: ${name}`;
        
        // Unlock submit terminal button once data asset is loaded
        confirmPaymentBtn.classList.remove('disabled');
        confirmPaymentBtn.removeAttribute('disabled');
    }

    function resetUploadState() {
        receiptUpload.value = "";
        fileNameFeedback.textContent = "";
        confirmPaymentBtn.classList.add('disabled');
        confirmPaymentBtn.setAttribute('disabled', 'true');
    }

    // Final Processing Action Confirmation Handlers
    confirmPaymentBtn.addEventListener('click', () => {
        alert(`Receipt Verification Submitted successfully!\n\nWe have logged your order for "${selectedTitle}" totaling ₦${selectedPrice.toLocaleString()}.\nOur admin desk will audit your upload to account 9166198230 to confirm booking.`);
        opayModal.classList.add('hidden');
        resetSelection();
    });
});