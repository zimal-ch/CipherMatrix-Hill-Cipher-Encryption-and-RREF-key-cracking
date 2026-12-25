"""CipherMatrix: Hill Cipher (Linear Algebra project)."""
import math                      # gcd
from collections import Counter  # count letters
from itertools import combinations  # try sets of blocks
import numpy as np               # vectors, matrix multiplication
import sympy as sp               # exact determinant, inverse mod 26
import matplotlib.pyplot as plt  # frequency chart


def clean_text(text, n):
    """Keep only A-Z and pad with X to a multiple of n."""
    cleaned = "".join(ch for ch in text.upper() if "A" <= ch <= "Z")
    while len(cleaned) % n != 0:
        cleaned += "X"
    return cleaned


def text_to_vectors(text, n):
    nums = [ord(ch) - ord("A") for ch in text]
    return [np.array(nums[i:i + n]).reshape(n, 1) for i in range(0, len(nums), n)]


def vectors_to_text(vectors):
    return "".join(chr(int(v) % 26 + ord("A")) for vec in vectors for v in vec.flatten())


def analyze_key(key_list):
    """A key works only if gcd(det(K), 26) = 1."""
    K = sp.Matrix(key_list)
    det = int(K.det())
    valid = math.gcd(det % 26, 26) == 1
    inverse = np.array(K.inv_mod(26).tolist(), dtype=int) if valid else None
    return {"matrix": np.array(key_list), "det": det, "valid": valid, "inverse": inverse}


def encrypt(plaintext, key_list):
    """C = K P (mod 26)"""
    info = analyze_key(key_list)
    if not info["valid"]:
        raise ValueError("Invalid key: it has no inverse mod 26.")
    n = len(key_list)
    cleaned = clean_text(plaintext, n)
    cipher = [(info["matrix"] @ p) % 26 for p in text_to_vectors(cleaned, n)]
    return vectors_to_text(cipher), cleaned


def decrypt(ciphertext, key_list):
    """P = K^-1 C (mod 26)"""
    info = analyze_key(key_list)
    if not info["valid"]:
        raise ValueError("Cannot decrypt: key has no inverse mod 26.")
    n = len(key_list)
    plain = [(info["inverse"] @ c) % 26 for c in text_to_vectors(ciphertext, n)]
    return vectors_to_text(plain)


def crack_key(known_plain, known_cipher, n):
    """Known-plaintext attack: K = C P^-1 (mod 26)."""
    p = text_to_vectors(known_plain, n)
    c = text_to_vectors(known_cipher, n)
    for idx in combinations(range(len(p)), n):
        P = sp.Matrix(np.hstack([p[i] for i in idx]))
        if math.gcd(int(P.det()) % 26, 26) == 1:
            C = sp.Matrix(np.hstack([c[i] for i in idx]))
            return np.array(((C * P.inv_mod(26)) % 26).tolist(), dtype=int)
    raise ValueError("No usable set of blocks; get more known text.")


def plot_frequencies(plain, cipher):
    letters = [chr(ord("A") + i) for i in range(26)]
    p, c = Counter(plain), Counter(cipher)
    x = np.arange(26)
    plt.figure(figsize=(11, 4))
    plt.bar(x - 0.2, [p[a] for a in letters], width=0.4, label="Plaintext")
    plt.bar(x + 0.2, [c[a] for a in letters], width=0.4, label="Ciphertext")
    plt.xticks(x, letters)
    plt.title("Letter frequency: plaintext vs. ciphertext")
    plt.ylabel("Count")
    plt.legend()
    plt.tight_layout()
    plt.savefig("frequency_analysis.png")
    plt.show()


if __name__ == "__main__":
    key = [[6, 24, 1], [13, 16, 10], [20, 17, 15]]
    cipher, plain = encrypt("LINEAR ALGEBRA AT PAF IAST HARIPUR", key)
    print("Plaintext :", plain)
    print("Ciphertext:", cipher)
    print("Decrypted :", decrypt(cipher, key))
    print("Cracked key:\n", crack_key(plain, cipher, 3))
    plot_frequencies(plain, cipher)
