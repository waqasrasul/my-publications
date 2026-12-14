"""Bifurcation data for the animated Figures 2, 3, 5, 6, 7 and 8 of the thermohaline paper.

Run:  python3 thermohaline_data.py   (from this folder)  -> writes ../data/bif.json
Each point is [R, w, stable]; w are the real fixed points of the paper's own equations:
  Fig 2  w=0 and w=±sqrt(2-R^2) (eqs 38-40), stability from the Jacobian (41), F=0.1
  Fig 3  real root of the cubic (57), F=0.1
  Fig 5  real roots of the cubic (61) for tau = -1,-0.5,0,0.5,1,2 (F=1)
  Fig 6  salt forcing, w(w^2+R^2) = (D-1) sqrt(2) R (eq 70), 5x5 Jacobian (81) with gamma=0, F=0.1
  Fig 7/8 quintic (80) (sign of tau as in the ODE (75)), 5x5 Jacobian (81), F = 1/(R Pr)
RK4 time series (Figs 4a, 9, 10) are integrated in the browser from eqs (29)-(31), (63)-(65), (73)-(75).
"""
import numpy as np, math, json
S2=math.sqrt(2)
def realroots(c):
    r=np.roots(c); return sorted(float(x.real) for x in r if abs(x.imag)<1e-7)
def J3(w,Ts,Tc,R,F):
    return np.array([[-1/F,-1/(2*F),0],[Tc,-R,w],[-Ts,-w,-R]])
def J5(w,Ts,Tc,Ss,Sc,R,F,D,g):
    return np.array([[-1/F,-1/(2*F),0,D/(2*F),0],[Tc,-R-g,w,0,0],[-Ts,-w,-R-g,0,0],[Sc,0,0,-R,w],[-Ss,0,0,-w,-R]])
def stable(J): return bool(np.max(np.linalg.eigvals(J).real)<0)
def fig2(F=0.1):
    pts=[]
    for R in np.linspace(0.02,2.0,100):
        pts.append([R,0.0,stable(J3(0,0,-4/R,R,F))])
        if R<S2:
            q=math.sqrt(2-R*R)
            for s in (1,-1):
                pts.append([R,s*q,stable(J3(s*q,-2*s*q,-2*R,R,F))])
    return pts
def fig3(F=0.1):
    pts=[]
    Rs=np.concatenate([np.linspace(0.01,0.3,30),np.linspace(0.3,15,150)])
    for R in Rs:
        for w in realroots([1,0,R*R,S2*R]):
            pts.append([R,w,stable(J3(w,-2*w,2*w*w/R,R,F))])
    return pts
def fig5(tau,F=1.0):
    pts=[]
    Rs=np.concatenate([np.linspace(0.005,0.5,60),np.linspace(0.5,15,140)])
    for R in Rs:
        for w in realroots([1,-tau,R*R,-R*R*tau+S2*R]):
            pts.append([R,w,stable(J3(w,-2*(w-tau),2*w*(w-tau)/R,R,F))])
    return pts
def fig6(D,F=0.1,Rmax=15):
    pts=[]
    Rs=np.concatenate([np.linspace(0.005,0.5,60),np.linspace(0.5,Rmax,140)])
    for R in Rs:
        for w in realroots([1,0,R*R,-(D-1)*S2*R]):
            Ss=2*R*S2/(w*w+R*R); Sc=-w*Ss/R; Ts=Ss; Tc=-w*Ts/R
            pts.append([R,w,stable(J5(w,Ts,Tc,Ss,Sc,R,F,D,0.0))])
    return pts
def quintic(R,D,g,tau):
    P=np.poly1d
    a=P([1,0,R*R]); b=P([1,0,(R+g)**2])
    Ssn=2*R*S2; Tsn=(2*S2+g)*(R+g)
    return (P([D*Ssn/2])*b - P([Tsn/2])*a + P([-1,tau])*a*b).coeffs
def fig7(tau,Pr,D=1,g=1,Rmax=2.4):
    pts=[]
    for R in np.linspace(0.01,Rmax,160):
        F=1/(R*Pr)
        for w in realroots(quintic(R,D,g,tau)):
            Ss=2*R*S2/(w*w+R*R); Sc=-w*Ss/R
            Ts=(2*S2+g)*(R+g)/(w*w+(R+g)**2); Tc=-w*Ts/(R+g)
            pts.append([R,w,stable(J5(w,Ts,Tc,Ss,Sc,R,F,D,g))])
    return pts

if __name__=='__main__':
    import os
    r3=lambda p:[[round(a,4),round(b,4),int(c)] for a,b,c in p]
    out={'fig2':r3(fig2()),'fig3':r3(fig3()),
     'fig5':{str(t):r3(fig5(t)) for t in (-1,-0.5,0,0.5,1,2)},
     'fig6':{str(D):r3(fig6(D)) for D in (0,0.5,0.75,1,1.25,1.5,2,3)},
     'fig7':{'0_10':r3(fig7(0,10)),'-1_10':r3(fig7(-1,10)),'0_1':r3(fig7(0,1)),'-1_1':r3(fig7(-1,1))}}
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','data'); os.makedirs(p,exist_ok=True)
    json.dump(out,open(os.path.join(p,'bif.json'),'w'),separators=(',',':'))
