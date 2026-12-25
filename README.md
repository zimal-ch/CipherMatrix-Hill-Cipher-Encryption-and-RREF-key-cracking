🔐 CipherMatrix — Hill Cipher Cryptography Lab







Interactive Python and web-based Hill Cipher lab featuring 2×2/3×3 matrix encryption, mod-26 invertibility checks, and PKCS#7 padding. Includes step-by-step inverse math, frequency charts, and RREF-based known-plaintext key cracking.

🛠️ Tech Stack & Graphics Style


Core Stack

• Frontend Web Lab (web/): Zero-dependency Vanilla JavaScript (ES6+), HTML5, and CSS3 Grid/Flexbox for instant offline execution in any browser.
• Backend & CLI Engine (python/): Python 3 powered by NumPy (matrix/vector operations), SymPy (exact modular determinants and matrix inverses), and Matplotlib (statistical frequency plots).

Graphics & UI Design System

• Theme: Dark-mode cybersecurity & computational math dashboard (#0F172A deep slate canvas with #18233B elevated card containers).
• Semantic Color Coding: Emerald green (#10B981) for invertible valid matrices and primary actions; crimson (#EF4444) for singular/non-invertible trap key alerts; royal blue (#3B82F6) vs. emerald (#10B981) dual-bar comparison charts.
• Typography & Layout: Monospace matrix blocks (ui-monospace) for aligned column vectors and augmented matrices, paired with a responsive 4-tab navigation layout.

✨ Key Features

• 2×2 & 3×3 Matrix Encryption/Decryption: Encodes alphabetic text into column vectors over \(\mathbb{Z}_{26}^{n}\) (\(A=0 \dots Z=25\)) and applies linear transformations (\(C \equiv K \cdot P \pmod{26}\) and \(P \equiv K^{-1} \cdot C \pmod{26}\)).
• Mod-26 PKCS#7 Padding: Appends length-encoded alphabetic padding (B=1, C=2, D=3) so messages of any length encrypt and decrypt unambiguously without trailing-character collisions.
• Live Key Invertibility Diagnostics: Validates whether \(\gcd(\det(K) \bmod 26, \; 26) = 1\), flags singular or non-invertible trap matrices, and computes modular inverse matrices via \(K^{-1} \equiv \det(K)^{-1}\text{adj}(K) \pmod{26}\).
• Step-by-Step Hand Math Breakdown: Displays intermediate determinants, modular multiplicative inverses, classical adjoint matrices, and block dot-product calculations.
• Known-Plaintext Attack (RREF Modulo 26): Automatically selects a linearly independent subset of blocks, constructs \([P^T \mid C^T]\), and applies Gauss-Jordan elimination modulo 26 to isolate \([I \mid K^T]\) and recover the secret key K.
• Frequency Distribution Visualization: Renders dual-bar histograms comparing raw plaintext vs. encrypted ciphertext character counts across A–Z.

📐 Mathematical Overview


Operation	Formula
Encryption
	\(C \equiv K \cdot P \pmod{26}\)
Invertibility Rule
	\(\gcd(\det(K) \bmod 26, \; 26) = 1\)
Modular Inverse Key
	\(K^{-1} \equiv (\det(K))^{-1} \cdot \text{adj}(K) \pmod{26}\)
Decryption
	\(P \equiv K^{-1} \cdot C \pmod{26}\)
Known-Plaintext Attack
	\([P^T \mid C^T] \xrightarrow{\text{RREF mod } 26} [I \mid K^T]\)


📁 Project Structure

Show Code
Download diagram SVG

🚀 Getting Started


1. Run the Web App (No Installation Required)

bash
git clone https://github.com
# Open web/index.html directly in Chrome, Edge, or Firefox
Use code with caution.

2. Run the Python CLI & Frequency Plotter

bash
cd CipherMatrix/python
pip install -r requirements.txt
python cipher_matrix.py
Use code with caution.

👥 Contributors

• Zimal Chohan (B24F1046CS221) — Mathematical Modeling, Modular Invertibility Proofs & Hand Calculations
• Fatima Nazir (B24F1666CS208) — Core Encryption/Decryption Engine & Key Validation
• Muneeba Shakir (B24F1982CS190) — RREF Cryptanalysis, Frequency Visualization & Web/Python Implementation
Developed as a Linear Algebra semester project at Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology (PAF-IAST), Haripur.
