import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

def plot_shor_and_bb84():
    fig, axes = plt.subplots(1, 2, figsize=(11, 4.3), dpi=300)

    y = np.arange(16)
    probs = np.zeros(16)
    for k in [0, 4, 8, 12]:
        probs[k] = 0.25
    axes[0].bar(y, probs, color="#2563eb", width=0.65)
    axes[0].set_xticks(y)
    axes[0].set_xlabel("Measured register state $y \\in \\{0,\\dots,15\\}$")
    axes[0].set_ylabel("Probability $|\\alpha_y|^2$")
    axes[0].set_title("Shor QFT Distribution ($N=15, a=7, r=4$)")
    axes[0].set_ylim(0, 0.35)
    axes[0].grid(True, axis="y", alpha=0.3)

    p = np.linspace(0, 1, 200)
    qber = 0.25 * p
    axes[1].plot(p * 100, qber * 100, color="#dc2626", lw=2.0, label="Intercept-Resend QBER ($0.25p$)")
    axes[1].axhline(11.0, color="#475569", ls="--", lw=1.2, label="Shor-Preskill security bound (~11%)")
    axes[1].set_xlabel("Eve interception rate $p$ (%)")
    axes[1].set_ylabel("Quantum Bit Error Rate — QBER (%)")
    axes[1].set_title("BB84 Eavesdropping Detection Curve")
    axes[1].grid(True, alpha=0.3)
    axes[1].legend(fontsize=8)

    fig.tight_layout()
    fig.savefig("papers/04-quantum-cryptography/figures/shor_bb84_analysis.png")
    plt.close(fig)

if __name__ == "__main__":
    plot_shor_and_bb84()
    print("Generated shor_bb84_analysis.png")
