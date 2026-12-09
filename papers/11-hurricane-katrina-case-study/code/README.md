# Katrina figures from WRF output

The published figures (2-11) come from WRF runs with the Betts-Miller-Janjic (BMJ) and Kain-Fritsch (KF) convection schemes.
These scripts regenerate like-for-like figures, as theme-aware SVG, from any `wrfout_d0*` files:

    python3 plot_katrina_figures.py --bmj wrfout_BMJ --kf wrfout_KF --time -1 --out ../figures/generated --patch ../index.html

| Figure content | WRF variables used |
|---|---|
| vertical velocity cross-section | `W` (destaggered), `PH`,`PHB` for height |
| cloud liquid / ice / precipitation | `QCLOUD`, `QICE`, `QRAIN`+`QSNOW` |
| radial velocity | `U`,`V` projected on the radius from the storm centre |
| potential temperature, relative humidity | `T`+300, `P`+`PB`, `QVAPOR` |
| PV on 310 / 330 / 360 K | `U`,`V`,`T`,`P`,`PB`, `XLAT`  (Ertel PV in PVU) |
| track, minimum pressure, maximum wind | `PSFC`,`T2`,`PH`/`PHB`, `U10`,`V10`, `XLAT`,`XLONG` |

Needs numpy, scipy, matplotlib (netCDF4 optional: classic NetCDF3 `wrfout` files are read with scipy).
`make_idealised_wrfout.py` writes an **idealised vortex** that exists only to test this pipeline; every figure made from it is watermarked.
No simulated Katrina output is included here: until real `wrfout` files are supplied the page keeps the original figures.
`--patch` replaces a page image only when a generated SVG exists for it.
The stratiform / cirriform / convective cloud-type maps need the paper's own classification rule and are not regenerated.
