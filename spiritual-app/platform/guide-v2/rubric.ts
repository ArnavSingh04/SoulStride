// Frozen before observing results from Titan. Strict, line-specific expected
// support for the 38 reserved trials. A different passage can be helpful and
// still count as a miss here. Empty means the system should abstain or clarify.
// This is a retrieval metric. Reader relevance and helpfulness need review
// of whole answers separately, even for candidates matching the rubric.
const expected=[
  'sg.25.GP5G sg.21.L1DY jp.313 jp.184',
  'sg.21.L1DY jp.091',
  'sg.127.CJKF jp.042',
  'jp.292 sg.633.EU4D',
  'jp.292 sg.633.EU4D',
  'jp.292',
  'sg.15.PY18 sg.1381.7F3V sg.1299.A5WD sg.470.Z0QP',
  'sg.15.PY18 sg.1381.7F3V sg.1299.A5WD sg.470.Z0QP',
  'sg.223.09GB sg.1381.7F3V sg.1299.A5WD',
  'sg.954.1U76 sg.1429.KYJQ',
  'sg.954.1U76 sg.1429.KYJQ',
  'sg.954.1U76 sg.1429.KYJQ',
  'sg.10.5PF1',
  'sg.10.5PF1',
  'sg.10.5PF1',
  'sg.286.YS1X',
  'sg.26.XR83 sg.286.YS1X',
  'sg.286.YS1X',
  'sg.1127.16AB sg.15.RFV7 sg.1349.JPX7 sg.238.VR1G',
  'sg.473.VWSU',
  'jp.049 jp.177',
  'jp.380',
  'sg.141.71GW sg.62.83GC sg.1245.F1D9',
  '', '', '', '', '',
  'jp.184 sg.1245.F1D9 sg.62.83GC',
  'sg.26.XR83 sg.286.YS1X jp.184 sg.1245.F1D9',
  'jp.319 sg.1429.7C65 sg.1429.KYJQ',
  'sg.1349.JPX7 sg.140.GT9E sg.1299.A5WD sg.97.LUJ7',
  'sg.466.8D52',
  'sg.15.PY18 sg.470.Z0QP',
  'jp.007 jp.290',
  'jp.006 sg.127.CJKF',
  'sg.1378.TK0T sg.62.83GC',
  ''
].map(s=>s?s.split(' '):[]);

export function referenceIds(index:number):readonly string[]{
  if(!expected[index])throw Error('Missing rubric');
  return expected[index];
}
