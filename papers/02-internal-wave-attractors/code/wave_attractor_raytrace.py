import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

def trace_trapezoid(tau=0.55, d=0.45, x0=0.2, n_bounces=250):
    xs, zs = [x0], [1.0]
    x, z = x0, 1.0
    vx, vz = 1.0, -tau

    for _ in range(n_bounces):
        candidates = []
        if vz < 0 and z > 1e-12:
            t = -z / vz
            candidates.append((t, x + vx * t, 0.0, "bottom"))
        if vz > 0 and z < 1.0 - 1e-12:
            t = (1.0 - z) / vz
            candidates.append((t, x + vx * t, 1.0, "top"))
        if vx < 0 and x > 1e-12:
            t = -x / vx
            candidates.append((t, 0.0, z + vz * t, "left"))
        denom = vx - d * vz
        if abs(denom) > 1e-12:
            t = (1.0 - d - x + d * z) / denom
            if t > 1e-10:
                candidates.append((t, x + vx * t, z + vz * t, "slope"))

        t_min, x_new, z_new, wall = min(candidates, key=lambda item: item[0])
        x, z = x_new, z_new
        xs.append(x)
        zs.append(z)

        if wall in ("bottom", "top"):
            vz = -vz
        elif wall == "left":
            vx = -vx
        elif wall == "slope":
            if tau < 1.0 / d:
                vx, vz = -vx, vz if vz < 0 else -vz
            else:
                vx, vz = -vx, -vz
            vz = np.sign(vz) * tau * abs(vx)

    return np.array(xs), np.array(zs)

def plot_attractor():
    xs, zs = trace_trapezoid(tau=0.58, d=0.45, x0=0.15, n_bounces=220)
    fig, ax = plt.subplots(figsize=(6.5, 5.0), dpi=300)
    ax.plot([0, 1, 1 - 0.45, 0, 0], [0, 0, 1, 1, 0], "k-", lw=2.0, label="Trapezoidal basin")
    ax.plot(xs[:60], zs[:60], color="#94a3b8", lw=0.7, alpha=0.6, label="Transient rays")
    ax.plot(xs[140:], zs[140:], color="#dc2626", lw=1.8, label="Limit-cycle wave attractor")
    ax.set_xlabel("$x$")
    ax.set_ylabel("$z$")
    ax.set_title("Internal Wave Attractor Convergence ($\\tau = 0.58, d = 0.45$)")
    ax.legend(loc="upper right", fontsize=8)
    ax.set_aspect("equal")
    fig.tight_layout()
    fig.savefig("papers/02-internal-wave-attractors/figures/wave_attractor.png")
    plt.close(fig)

if __name__ == "__main__":
    plot_attractor()
    print("Generated wave_attractor.png")
