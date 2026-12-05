(() => {
    const btnElement = document.querySelector(".btn");
    const inputElement = document.getElementById("input");
    const copyBtn = document.getElementById("copyBtn");
    const alertBox = document.getElementById("alertBox");
    const tableBody = document.getElementById("tableBody");

    const KEY_PREFIX = "pw_";
    const MAX_ENTRIES = 10;
    const CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+?:{}[]";
    const PASSWORD_LENGTH = 15;

    let alertTimeout;

    function createUniqueKey() {
        const suffix = Math.random().toString(36).slice(2, 7);
        return `${KEY_PREFIX}${Date.now()}_${suffix}`;
    }

    function generatePassword() {
        const randomValues = new Uint32Array(PASSWORD_LENGTH);
        window.crypto.getRandomValues(randomValues);
        return Array.from(randomValues, (val) => CHARS[val % CHARS.length]).join("");
    }

    function getAllUniquePasswordEntries() {
        const entries = [];

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key || !key.startsWith(KEY_PREFIX)) continue;

            const raw = localStorage.getItem(key);
            if (!raw) continue;

            try {
                const data = JSON.parse(raw);
                entries.push({
                    key,
                    password: data.password || "",
                    email: data.email || ""
                });
            } catch {
                entries.push({
                    key,
                    password: raw,
                    email: ""
                });
            }
        }

        return entries.sort((a, b) => {
            const timeA = Number(a.key.split("_")[1]) || 0;
            const timeB = Number(b.key.split("_")[1]) || 0;
            return timeB - timeA;
        });
    }

    function enforceMaxEntries() {
        const entries = getAllUniquePasswordEntries();
        if (entries.length <= MAX_ENTRIES) return;

        entries.slice(MAX_ENTRIES).forEach((entry) => {
            localStorage.removeItem(entry.key);
        });
    }

    function saveUniquePassword(password, email = "") {
        const key = createUniqueKey();
        localStorage.setItem(key, JSON.stringify({ password, email }));
        enforceMaxEntries();
        renderTable();
    }

    function showCopyAlert(text) {
        navigator.clipboard.writeText(text);
        if (!alertBox) return;

        alertBox.classList.add("show");
        clearTimeout(alertTimeout);
        alertTimeout = setTimeout(() => {
            alertBox.classList.remove("show");
        }, 2000);
    }

    function renderTable() {
        if (!tableBody) return;

        const entries = getAllUniquePasswordEntries();
        tableBody.innerHTML = "";

        if (entries.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: #888;">No saved passwords yet</td></tr>`;
            return;
        }

        entries.forEach((item) => {
            const row = document.createElement("tr");

            const emailCell = document.createElement("td");
            const emailInput = document.createElement("input");
            emailInput.type = "text";
            emailInput.placeholder = "Enter email...";
            emailInput.value = item.email;
            emailInput.className = "email-input";
            emailInput.addEventListener("input", (e) => {
                localStorage.setItem(
                    item.key,
                    JSON.stringify({ password: item.password, email: e.target.value })
                );
            });
            emailCell.appendChild(emailInput);

            const pwdCell = document.createElement("td");
            pwdCell.textContent = item.password;
            pwdCell.style.fontFamily = "monospace";
            pwdCell.style.letterSpacing = "1px";

            const actionCell = document.createElement("td");
            const tableCopyBtn = document.createElement("button");
            tableCopyBtn.textContent = "Copy";
            tableCopyBtn.className = "table-copy-btn";
            tableCopyBtn.addEventListener("click", () => {
                showCopyAlert(item.password);
            });
            actionCell.appendChild(tableCopyBtn);

            const deleteCell = document.createElement("td");
            const tableDeleteBtn = document.createElement("button");
            tableDeleteBtn.textContent = "Delete";
            tableDeleteBtn.className = "table-delete-btn";
            tableDeleteBtn.addEventListener("click", () => {
                localStorage.removeItem(item.key);
                renderTable();
            });
            deleteCell.appendChild(tableDeleteBtn);

            row.append(emailCell, pwdCell, actionCell, deleteCell);
            tableBody.appendChild(row);
        });
    }

    btnElement?.addEventListener("click", () => {
        const newPassword = generatePassword();
        if (inputElement) inputElement.value = newPassword;
        saveUniquePassword(newPassword);
    });

    copyBtn?.addEventListener("click", () => {
        if (!inputElement || inputElement.value === "") return;
        showCopyAlert(inputElement.value);

        const entries = getAllUniquePasswordEntries();
        if (entries.length === 0 || entries[0].password !== inputElement.value) {
            saveUniquePassword(inputElement.value);
        }
    });

    renderTable();
})();