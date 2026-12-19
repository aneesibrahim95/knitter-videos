import React from 'react';
import {S01, S02, S03b, S04, S05, S06b, S07, S08, S09, S10, chapter, S11, S12, S13, S14, S15} from './shots1';
import {S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34} from './shots2';
const CH1 = chapter('k_01', '1', 'ഒരു ത്രികോണം');
const CH2 = chapter('r_01', '2', 'പണ്ടും ഇങ്ങനെയായിരുന്നോ?');
const CH3 = chapter('w_01', '3', 'രണ്ട് തെറ്റായ വഴികൾ');
const CH4 = chapter('f_01', '4', 'ശരിയായ വഴി');
const CH5 = chapter('e_01', '', 'അരുണിന്റെ വീട്ടിൽ, വീണ്ടും');
const CH6 = chapter('t_01', '', 'ഒരു കാര്യം കൂടി');
// each entry: first sentence of the shot
export const SHOTS: [string, React.FC][] = [
  ['h_01', S01], ['h_05', S02], ['h_06', S03b], ['h_08', S04],
  ['s_01', S05], ['s_03', S06b], ['s_04', S07], ['s_06', S08], ['s_08', S09], ['s_11', S10],
  ['k_01', CH1], ['k_02', S11], ['k_05', S12], ['k_08', S13], ['k_10', S14], ['k_11', S15],
  ['r_01', CH2], ['r_02', S16], ['r_04', S17], ['r_06', S18], ['r_09', S19], ['r_13', S20],
  ['w_01', CH3], ['w_02', S21], ['w_06', S22], ['w_09', S23],
  ['f_01', CH4], ['f_02', S24], ['f_04', S25], ['f_07', S26], ['f_10', S27], ['f_13', S28],
  ['e_01', CH5], ['e_02', S29], ['e_04', S30], ['e_06', S31],
  ['t_01', CH6], ['t_02', S32], ['t_04', S33], ['o_01', S34],
];
