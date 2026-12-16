#!/usr/bin/env python3
"""Audit raw/escaped LaTeX and delimiter balance in papers/*/index.html and papers/editable/*.md.
Reports (does not edit): escaped delimiters, \\left/\\right imbalance, unbalanced braces, TeX macros outside math, unmatched \\( \\) \\[ \\]."""
import re, glob, sys, html
MAC = r'\\(?:mathbb|mathcal|frac|sqrt|sum|int|lim|partial|nabla|alpha|beta|gamma|nu|omega|infty|left|right|operatorname|text|widehat|hat|vec|ell|exists|forall|ge|le|to|cdot|times)\b'
def spans(t):
    out=[]; 
    for m in re.finditer(r'\\\((.+?)\\\)|\\\[(.+?)\\\]|\$\$(.+?)\$\$|(?<!\\)\$([^$\n]+?)\$',t,re.S): out.append((m.start(),m.end(),m.group(1) or m.group(2) or m.group(3) or m.group(4)))
    return out
def strip_html(t): return re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S)
rep={}
for f in sorted(glob.glob('papers/*/index.html')+glob.glob('papers/editable/*.md')):
    raw=open(f,encoding='utf8').read(); t=html.unescape(strip_html(raw)) if f.endswith('.html') else raw
    iss=[]
    n=len(re.findall(r'\\\\[()\[\]]',t)); 
    if n: iss.append('%d escaped delimiters (\\\\( \\\\) \\\\[ \\\\])'%n)
    o=len(re.findall(r'\\\(',t)); c=len(re.findall(r'\\\)',t))
    if o!=c: iss.append('inline delimiters unbalanced %d vs %d'%(o,c))
    o=len(re.findall(r'\\\[',t)); c=len(re.findall(r'\\\]',t))
    if o!=c: iss.append('display delimiters unbalanced %d vs %d'%(o,c))
    sp=spans(t); inside=[(a,b) for a,b,_ in sp]
    for a,b,body in sp:
        if len(re.findall(r'\\left\b',body))!=len(re.findall(r'\\right\b',body)): iss.append('\\left/\\right mismatch: '+body[:70].replace('\n',' '))
        if body.count('{')!=body.count('}')+body.count('\\{')*0 and body.replace('\\{','').replace('\\}','').count('{')!=body.replace('\\{','').replace('\\}','').count('}'): iss.append('braces unbalanced: '+body[:70].replace('\n',' '))
    # macros outside maths (visible text only)
    vis=t
    for a,b in reversed(inside): vis=vis[:a]+' '+vis[b:]
    vis=re.sub(r'<[^>]+>',' ',vis) if f.endswith('.html') else re.sub(r'`[^`]*`','',vis)
    for m in re.finditer(MAC,vis): iss.append('TeX macro outside math: '+vis[max(0,m.start()-25):m.end()+25].replace('\n',' ')); 
    rep[f]=iss
bad=0
for f,i in rep.items():
    if i: bad+=1; print('\n%s  (%d issues)'%(f,len(i))); [print('   -',x) for x in i[:12]]
    else: print('OK   ',f)
sys.exit(0)
