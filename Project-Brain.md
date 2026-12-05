# 🔐 Recap (REC) - My Simple & Secure Password Generator

Hey there! 👋 Welcome to **Random password Generate**. 

I built this little project because I was tired of constantly coming up with weird passwords like `P@ssword123!` or letting my browser generate ones that I couldn't keep track of. 

This is a clean, modern, and super secure password generator that runs completely in your browser. It doesn't just generate strong keys; it also remembers your last 10 passwords and lets you add quick notes (like your email or the website name) next to them so you don't forget what they were for.

And the best part? No databases, no sign-ups, and absolutely zero tracking. Everything stays right on your screen and inside your browser!

---

## ⚡ What makes this cool?

- **🎲 Actually Random Passwords**  
  Unlike basic generators that just use a lazy `Math.random()`, this uses your browser's built-in **Web Cryptography API** (`window.crypto.getRandomValues`). That means the 15-character passwords it generates are cryptographically secure and incredibly hard to crack.
  
- **🧠 Local Memory (No logins needed!)**  
  When you generate or copy a password, it gets saved to your browser's `localStorage` automatically. Even if you refresh the page or close the tab, your recent passwords will still be right there waiting for you.

- **🏷️ Quick Tags & Notes**  
  Got a password for Netflix or Github? You can type your email/website right inside the history table next to the password, and it saves instantly as you type!

- **📋 Copy-Paste made easy**  
  Click the copy button and boom—your password is on your clipboard. A cozy little toast alert pops up at the bottom right corner telling you **"Password Copied🫣"**.

- **🧹 Self-cleaning History**  
  It keeps a rolling list of your **10 most recent passwords**. Once you generate an 11th one, it automatically tidies up the oldest one so your screen never gets cluttered.

- **✨ Gorgeous Dark Mode UI**  
  Built with a glassmorphism theme, backdrop blurs, fluid glow highlights, and linear gradients that are easy on your eyes. It looks great on both your desktop monitor and your phone!

---

## 🚀 How to use it

Because there are no complex databases or heavy backend servers, you can run this instantly.

### The Super Easy Way
Just download the code, find the `index.html` file, and double-click it. It will open right up in your default web browser!

### The Developer Way (With Live Reload)
If you're using VS Code:
1. Install the **Live Server** extension.
2. Right-click `index.html` and hit **"Open with Live Server"**.
3. It will launch dynamically at `http://127.0.0.1:5500/`.
---
## 🚀 Another way to generate password
##
```bash
// // //option 1
// // //------------
// // function CreatePassword() {
// //     const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+?:{}[]";
// //     const passwordLength = 15;
// //     let password = "";
// //     let lastRandomNum = 0;
// //     for (let index = 0; index < passwordLength; index++) {
// //         lastRandomNum = Math.floor(Math.random() * chars.length);
// //         password += chars.substring(lastRandomNum, lastRandomNum + 1);
// //     }
// //     // to show index number with passwrod
// //     console.log(password + " (Last index was: " + lastRandomNum + ")");
    
// //     return password;
// // }

// // option 2
// // ------------
// // function generatePassword() {
// //     const passwordLength = 15;
// //     const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+?:{}[]";
    
// //     // array to hold random values for the entire length
// //     const randomValues = new Uint32Array(passwordLength);
    
// //     // bult in crypto its only accept TypedArray (like Uint8Array, Uint32Array, etc.).
// //     window.crypto.getRandomValues(randomValues);

// //     return Array.from(randomValues, (val) => chars[val % chars.length]).join("");
// // }

// // // option 3
// // // ------------
// // function generateBase64Password() {
// //     const buffer = new Uint8Array(11); // 11 bytes roughly translates to 15 base64 characters
// //     window.crypto.getRandomValues(buffer);

// //     // convert bytes to a binary string then encode to Base64
// //     const binaryString = String.fromCharCode(...buffer);
// //     const base64Password = btoa(binaryString)
// //         .replace(/[/+=]/g, '') // 😁 optional: remove symbols like /, +, = if you want cleaner passwords
// //         .slice(0, 14);         // trim it down to 14 characters

// //     return base64Password;
// // }
```
---

## 🛠️ What's under the hood?

I kept this project clean and dependency-free:
- **HTML5** for the bones.
- **CSS3** for the beautiful styling (animations, gradients, tooltips, responsive layout).
- **FontAwesome** for the sleek icons.
- **Vanilla JavaScript** (ES6+) for the logic—wrapped in an IIFE to keep the global scope clean.

---

## 📂 Code Map

Here's how the files are set up:
```bash
Recap/
├── index.html          # The structure & UI layout
├── style.css           # Custom styles, dark theme, and mobile responsiveness
├── home.js            # The brain of the app (crypto logic, storage, & UI rendering)
└── README.md           # This file!
```

---

## 🔒 Privacy & Safety Check

Your passwords belong to you, and only you. 
- **No data is ever uploaded.** Everything is stored locally on your machine.
- No network requests are made, meaning zero chance of interception.
- Make sure to clear your browser's local storage if you are using this on a public or shared computer!

---

*Hope this project makes your digital life a tiny bit safer! If you have suggestions or just like how it looks, feel free to Contact with me!* 💻✨

