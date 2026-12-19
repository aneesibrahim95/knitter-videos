import React from 'react';
import {A1, A2, A3, A4, A5, B1, B2, B3, B4, B5, B6} from './shotsA';
import {C1, C2, C3, C4, C5, C6, D1, D2, D3, D4, D5, D6, D7, D8} from './shotsB';
import {E1, E2, E3, E4, E5, E6, F1, F2, F3, F4} from './shotsC';
import {G1, G2, G3, G4, G5, O1} from './shotsD';
// each entry: first sentence of the shot
export const SHOTS: [string, React.FC][] = [
  ['c_12', A4], ['c_01', A1], ['c_05', A2], ['c_09', A3], ['c_13', A5],
  ['k_01', B1], ['k_03', B2], ['k_04', B3], ['k_07', B4], ['k_09', B5], ['k_11', B6],
  ['v_01', C1], ['v_02', C2], ['v_05', C3], ['v_13', C4], ['v_16', C5], ['v_19', C6],
  ['h_01', D1], ['h_05', D2], ['h_07', D3], ['h_13', D4], ['h_15', D5], ['h_16', D6], ['h_20', D7], ['h_24', D8],
  ['s_01', E1], ['s_04', E2], ['s_07', E3], ['s_09', E4], ['s_14', E5], ['s_17', E6],
  ['d_01', F1], ['d_03', F2], ['d_09', F3], ['d_14', F4],
  ['t_01', G1], ['t_02', G2], ['t_06', G3], ['t_08', G4], ['t_12', G5], ['o_01', O1],
];
