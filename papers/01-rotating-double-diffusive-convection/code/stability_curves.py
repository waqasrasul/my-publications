import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

def stationary_rayleigh(a, Rs, T):
    k2 = np.pi**2 + a**2
    return (k2**3 + np.pi**2 * T) / (a**2) + Rs

def oscillatory_rayleigh(a, Rs, T, sigma, tau):
    k2 = np.pi**2 + a**2
    term1 = (sigma + tau) / (sigma + 1.0) * (k2**3 / a**2)
    term2 = ((sigma + tau) * (1.0 + tau) / (sigma * (1.0 + sigma))) * (np.pi**2 * T / a**2)
    term3 = (sigma / (sigma + 1.0)) * Rs
    return term1 + term2 + term3

def plot_stability_boundaries():
    a = np.linspace(0.4, 6.0, 600)
    sigma, tau = 7.0, 0.01
    Rs = 500.0

    fig, axes = plt.subplots(1, 2, figsize=(11, 4.5), dpi=300)

    for T, ls in [(0, "-"), (1e4, "--"), (1e5, ":")]:
        R_stat = stationary_rayleigh(a, Rs, T)
        R_osc = oscillatory_rayleigh(a, Rs, T, sigma, tau)
        axes[0].semilogy(a, R_stat, linestyle=ls, lw=1.8, label=f"Stationary (T={T:.0e})")
        axes[1].semilogy(a, R_osc, linestyle=ls, lw=1.8, label=f"Oscillatory (T={T:.0e})")

    for ax, title in zip(axes, ["Stationary Marginal Stability $R^{(s)}(a)$",
                                 "Oscillatory Marginal Stability $R^{(o)}(a)$"]):
        ax.set_xlabel("Horizontal wavenumber $a$")
        ax.set_ylabel("Thermal Rayleigh number $R$")
        ax.set_title(title)
        ax.grid(True, which="both", alpha=0.3)
        ax.legend(fontsize=8)

    fig.tight_layout()
    fig.savefig("papers/01-rotating-double-diffusive-convection/figures/stability_boundaries.png")
    plt.close(fig)

if __name__ == "__main__":
    plot_stability_boundaries()
    print("Generated stability_boundaries.png")
