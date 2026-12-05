import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

def plot_stommel_hysteresis():
    delta = 0.2
    y = np.linspace(-1.5, 1.5, 1200)
    F = y * (1.0 - 1.0 / (1.0 + delta * np.abs(y)))

    fig, ax = plt.subplots(figsize=(7.0, 4.5), dpi=300)
    ax.plot(F, y, color="#1d4ed8", lw=2.0, label="Equilibrium overturning branches")
    ax.axhline(0, color="k", lw=0.8, ls="--")
    ax.set_xlabel("Freshwater forcing parameter $F$")
    ax.set_ylabel("Dimensionless overturning strength $y$")
    ax.set_title("Stommel Two-Box Thermohaline Hysteresis Curve")
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=8)
    fig.tight_layout()
    fig.savefig("papers/03-thermohaline-circulation/figures/stommel_hysteresis.png")
    plt.close(fig)

if __name__ == "__main__":
    plot_stommel_hysteresis()
    print("Generated stommel_hysteresis.png")
