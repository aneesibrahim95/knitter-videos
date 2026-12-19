import math,sys
sys.path.insert(0,'/root/brand3')
from dirs import tref, mono
RUST='#c8462a';INK='#1d1916';PAPER='#ece3d2'
HEAD='''M250 820 C262 720 246 655 222 596 C170 482 182 312 296 228 C398 152 548 160 610 258
C640 306 642 350 634 382 L676 458 C680 468 674 476 662 478 L640 482
C646 500 648 516 642 530 L654 544 C656 552 650 558 640 560
C644 592 632 614 600 620 C568 626 548 636 544 668 L548 820 Z'''
def icon(bg,head,knot):
    k=mono(tref(418,372,50,rot=0),30,knot,head)
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="{bg}"/><g transform="translate(-30,0)"><path d="{HEAD}" fill="{head}"/>{k}</g></svg>'
open('H1.svg','w').write(icon(PAPER,INK,RUST))
open('H2.svg','w').write(icon(RUST,PAPER,INK))
open('H3.svg','w').write(icon(INK,PAPER,RUST))
