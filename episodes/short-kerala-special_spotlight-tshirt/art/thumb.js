const COVERS = {
  A: () => nsIds('covA', defs(SH_A) + R(0,0,1080,1920,'url(#sky)') + R(0,1260,1080,660,'#8d5336')
    + TXT(540,460,'23%',196,'#d95338') + TXT(540,560,'മാത്രം ശ്രദ്ധിച്ചു!',72,'#131b3d')
    + G(540,940,1.2,shajir(SH_A,{smile:1,brow:.4}))),
  B: () => nsIds('covB', bookTeaBench(SH_B,{grid:1,noticed:23,label:'50% കരുതി',sub:'23% മാത്രം!'}))
};
