<div align="center">

# 🔐 CipherMatrix

### Hill Cipher Cryptography Lab

**Encrypt, decrypt and crack messages with linear algebra modulo 26.**

![Python](https://img.shields.io/badge/Python-3-3776AB?style=for-the-badge&logo=python&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white)
![SymPy](https://img.shields.io/badge/SymPy-3B5526?style=for-the-badge&logo=sympy&logoColor=white)
![Dependencies](https://img.shields.io/badge/Web_Lab-Zero_Dependencies-10B981?style=for-the-badge)

[Features](#-key-features) • [Math](#-mathematical-overview) • [Quick Start](#-getting-started) • [Team](#-contributors)

</div>

---

## 🌌 Overview

CipherMatrix is an interactive Python and web-based Hill Cipher lab. It supports **2×2 and 3×3** matrix encryption, mod-26 invertibility checks and PKCS#7 padding, with step-by-step inverse math, frequency charts and RREF-based known-plaintext key recovery.

```mermaid
flowchart LR
    A[📝 Plaintext] --> B[🧩 Pad and split into blocks]
    B --> C[✖️ Multiply by K mod 26]
    C --> D[🔒 Ciphertext]
    D --> E[✖️ Multiply by K⁻¹ mod 26]
    E --> F[🔓 Remove padding]
```

## ✨ Key Features

| | Feature | What it does |
|:-:|---|---|
| 🔢 | **2×2 and 3×3 encryption** | Encodes letters (`A=0 … Z=25`) into column vectors and applies the key matrix |
| 🧱 | **Mod-26 PKCS#7 padding** | Appends length-encoded letters (`B=1`, `C=2`, `D=3`) so padding can be removed unambiguously |
| 🩺 | **Live key diagnostics** | Checks invertibility and flags singular or non-invertible trap keys |
| 🧮 | **Step-by-step math** | Shows determinants, modular inverses, adjoint matrices and block dot products |
| 🕵️ | **Known-plaintext attack** | Recovers the secret key using Gauss-Jordan elimination mod 26 |
| 📊 | **Frequency charts** | Compares plaintext and ciphertext letter counts across A–Z |

## 📐 Mathematical Overview

| Operation | Formula |
|---|---|
| **Encryption** | $`C \equiv K \cdot P \pmod{26}`$ |
| **Invertibility rule** | $`\gcd(\det(K) \bmod 26,\ 26) = 1`$ |
| **Modular inverse key** | $`K^{-1} \equiv (\det K)^{-1} \cdot \text{adj}(K) \pmod{26}`$ |
| **Decryption** | $`P \equiv K^{-1} \cdot C \pmod{26}`$ |
| **Known-plaintext attack** | $`[P^T \mid C^T] \xrightarrow{\text{RREF mod } 26} [I \mid K^T]`$ |

<details>
<summary><b>🔍 Worked example: one 2×2 block (click to expand)</b></summary>

<br>

Encrypt the block `HI` $`= (7, 8)^T`$ with this key:

```math
K = \begin{bmatrix} 3 & 3 \\ 2 & 5 \end{bmatrix}
```

**1. Encrypt**

```math
C \equiv K \begin{bmatrix} 7 \\ 8 \end{bmatrix} = \begin{bmatrix} 45 \\ 54 \end{bmatrix} \equiv \begin{bmatrix} 19 \\ 2 \end{bmatrix} \pmod{26} \;\rightarrow\; \texttt{TC}
```

**2. Check the key**

$`\det K = 9`$ and $`\gcd(9, 26) = 1`$, so the key is invertible. Also $`9^{-1} \equiv 3 \pmod{26}`$.

**3. Invert and decrypt**

```math
K^{-1} \equiv 3 \begin{bmatrix} 5 & -3 \\ -2 & 3 \end{bmatrix} \equiv \begin{bmatrix} 15 & 17 \\ 20 & 9 \end{bmatrix} \pmod{26}
```

```math
K^{-1} \begin{bmatrix} 19 \\ 2 \end{bmatrix} \equiv \begin{bmatrix} 7 \\ 8 \end{bmatrix} \pmod{26} \;\rightarrow\; \texttt{HI}
```

*This shows the core block math only, without padding.*

</details>

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Web lab** (`web/`) | Vanilla JavaScript (ES6+), HTML5, CSS3 Grid and Flexbox; runs offline |
| **CLI engine** (`python/`) | Python 3 with NumPy (matrix operations), SymPy (exact modular inverses) and Matplotlib (frequency plots) |

## 🎨 Design System

Dark-mode cybersecurity dashboard with a responsive 4-tab layout and monospace (`ui-monospace`) matrix blocks.

| Color | Hex | Used for |
|:-:|:-:|---|
| ![#0F172A](https://img.shields.io/badge/-%20-0F172A?style=flat-square) | `#0F172A` | Deep slate canvas |
| ![#18233B](https://img.shields.io/badge/-%20-18233B?style=flat-square) | `#18233B` | Elevated cards |
| ![#10B981](https://img.shields.io/badge/-%20-10B981?style=flat-square) | `#10B981` | Valid keys, primary actions, chart series |
| ![#EF4444](https://img.shields.io/badge/-%20-EF4444?style=flat-square) | `#EF4444` | Non-invertible key alerts |
| ![#3B82F6](https://img.shields.io/badge/-%20-3B82F6?style=flat-square) | `#3B82F6` | Comparison chart series |

## 📁 Project Structure

```text
CipherMatrix/
├── web/
│   └── index.html          # Interactive web lab
├── python/
│   ├── cipher_matrix.py    # CLI engine and frequency plotter
│   └── requirements.txt    # Python dependencies
└── README.md
```

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/<your-username>/CipherMatrix.git
cd CipherMatrix
```

### 🌐 Option 1: Web app (no installation)

Open `web/index.html` in Chrome, Edge or Firefox.

### 🐍 Option 2: Python CLI and frequency plotter

```bash
cd python
pip install -r requirements.txt
python cipher_matrix.py
```

## 👥 Contributors

| Member | ID | Role |
|---|---|---|
| **Zimal Chohan** | `B24F1046CS221` | Mathematical modeling, modular invertibility proofs and hand calculations |
| **Fatima Nazir** | `B24F1666CS208` | Core encryption/decryption engine and key validation |
| **Muneeba Shakir** | `B24F1982CS190` | RREF cryptanalysis, frequency visualization and web/Python implementation |

---

<div align="center">

🎓 **Linear Algebra Semester Project**<br>
Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology (PAF-IAST), Haripur

⭐ *If you found this project helpful, consider giving it a star!*

</div>
