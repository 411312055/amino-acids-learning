/** 20 Standard Amino Acids Interactive Biochemistry Dataset **/
const AMINO_ACIDS_DATA = [
  {
    "id": "gly",
    "nameEn": "Glycine",
    "nameZh": "甘胺酸",
    "code3": "Gly",
    "code1": "G",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "NCC(=O)O",
    "formula": "C2H5NO2",
    "mw": 75.07,
    "pI": 5.97,
    "pK1": 2.34,
    "pK2": 9.6,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-H",
    "sideChainGroup": "氫原子 (單純氫原子，無側鏈碳)",
    "chiralCenters": 0,
    "absorption": "無顯著紫外光吸收",
    "mnemonicCode": "G 代表 Glycine。20種胺基酸中結構最簡單、空間位阻最小。",
    "mnemonicFormula": "「甘」是甜的意思，最初從水解明膠中發現具甜味；側鏈只有一個 -H，像一朵輕盈的小雲朵。",
    "examNotes": [
      "⭐【唯一無光學活性】：20種標準胺基酸中唯一「無手性碳（Achiral）」的胺基酸，無旋光度！",
      "⭐【唯一側鏈無碳原子】：側鏈僅為一個氫原子（-H），對疏水作用幾乎沒有貢獻。",
      "⭐【構型柔韌度最高】：空間位阻最小，在 Ramachandran 圖上允許的二面角（phi/psi）範圍最廣。",
      "⭐【膠原蛋白必備】：膠原蛋白三股螺旋中，每三個殘基必定出現一次 Gly（Gly-X-Y 重複序列），只有它能塞入超螺旋核心狹窄空間。",
      "⭐【神經抑制介質】：在脊髓與腦幹中作為重要抑制性神經傳導物質。"
    ],
    "functions": "構成蛋白質最基本單元、合成血紅素前驅物（ALA）、合成嘌呤（Purine）與肌酸（Creatine）、與膽酸結合形成甘膽酸。",
    "tags": [
      "無手性中心",
      "體積最小",
      "非極性",
      "膠原蛋白"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-0 atom-1' d='M 74.7,143.7 L 103.0,160.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 103.0,160.0 L 131.3,176.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 131.3,176.3 L 196.9,138.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 202.6,141.8 L 202.6,108.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 202.6,108.0 L 202.6,74.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 191.2,141.8 L 191.2,108.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 191.2,108.0 L 191.2,74.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 196.9,138.5 L 224.5,154.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 224.5,154.4 L 252.2,170.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 129.9,175.5 L 131.3,176.3 L 134.6,174.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 193.6,140.4 L 196.9,138.5 L 198.3,139.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 33.0 130.0\nL 35.3 130.0\nL 35.3 137.2\nL 44.0 137.2\nL 44.0 130.0\nL 46.3 130.0\nL 46.3 147.0\nL 44.0 147.0\nL 44.0 139.1\nL 35.3 139.1\nL 35.3 147.0\nL 33.0 147.0\nL 33.0 130.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 49.6 146.4\nQ 50.0 145.3, 51.0 144.7\nQ 52.0 144.1, 53.4 144.1\nQ 55.1 144.1, 56.0 145.1\nQ 57.0 146.0, 57.0 147.6\nQ 57.0 149.3, 55.7 150.8\nQ 54.5 152.4, 52.0 154.2\nL 57.1 154.2\nL 57.1 155.5\nL 49.6 155.5\nL 49.6 154.4\nQ 51.7 152.9, 52.9 151.8\nQ 54.2 150.7, 54.8 149.7\nQ 55.4 148.7, 55.4 147.7\nQ 55.4 146.6, 54.8 146.0\nQ 54.3 145.4, 53.4 145.4\nQ 52.5 145.4, 51.9 145.8\nQ 51.2 146.1, 50.8 146.9\nL 49.6 146.4\n' fill='#0000FF'/>\n<path class='atom-0' d='M 62.0 130.0\nL 67.6 139.0\nQ 68.2 139.9, 69.0 141.5\nQ 69.9 143.1, 70.0 143.2\nL 70.0 130.0\nL 72.2 130.0\nL 72.2 147.0\nL 69.9 147.0\nL 63.9 137.1\nQ 63.2 136.0, 62.5 134.7\nQ 61.8 133.4, 61.6 132.9\nL 61.6 147.0\nL 59.3 147.0\nL 59.3 130.0\nL 62.0 130.0\n' fill='#0000FF'/>\n<path class='atom-3' d='M 189.1 62.8\nQ 189.1 58.8, 191.1 56.5\nQ 193.1 54.2, 196.9 54.2\nQ 200.7 54.2, 202.7 56.5\nQ 204.7 58.8, 204.7 62.8\nQ 204.7 67.0, 202.7 69.3\nQ 200.6 71.6, 196.9 71.6\nQ 193.2 71.6, 191.1 69.3\nQ 189.1 67.0, 189.1 62.8\nM 196.9 69.7\nQ 199.5 69.7, 200.9 68.0\nQ 202.3 66.2, 202.3 62.8\nQ 202.3 59.5, 200.9 57.8\nQ 199.5 56.1, 196.9 56.1\nQ 194.3 56.1, 192.9 57.8\nQ 191.5 59.5, 191.5 62.8\nQ 191.5 66.3, 192.9 68.0\nQ 194.3 69.7, 196.9 69.7\n' fill='#FF0000'/>\n<path class='atom-4' d='M 254.7 176.4\nQ 254.7 172.3, 256.7 170.0\nQ 258.7 167.8, 262.5 167.8\nQ 266.2 167.8, 268.2 170.0\nQ 270.3 172.3, 270.3 176.4\nQ 270.3 180.5, 268.2 182.9\nQ 266.2 185.2, 262.5 185.2\nQ 258.7 185.2, 256.7 182.9\nQ 254.7 180.5, 254.7 176.4\nM 262.5 183.3\nQ 265.1 183.3, 266.4 181.6\nQ 267.9 179.8, 267.9 176.4\nQ 267.9 173.1, 266.4 171.4\nQ 265.1 169.7, 262.5 169.7\nQ 259.9 169.7, 258.5 171.4\nQ 257.1 173.0, 257.1 176.4\nQ 257.1 179.8, 258.5 181.6\nQ 259.9 183.3, 262.5 183.3\n' fill='#FF0000'/>\n<path class='atom-4' d='M 272.9 167.9\nL 275.2 167.9\nL 275.2 175.2\nL 283.9 175.2\nL 283.9 167.9\nL 286.2 167.9\nL 286.2 184.9\nL 283.9 184.9\nL 283.9 177.1\nL 275.2 177.1\nL 275.2 184.9\nL 272.9 184.9\nL 272.9 167.9\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-0 atom-1' d='M 74.7,143.7 L 103.0,160.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 103.0,160.0 L 131.3,176.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 131.3,176.3 L 196.9,138.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 202.6,141.8 L 202.6,108.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 202.6,108.0 L 202.6,74.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 191.2,141.8 L 191.2,108.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 191.2,108.0 L 191.2,74.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 196.9,138.5 L 224.5,154.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 224.5,154.4 L 252.2,170.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 129.9,175.5 L 131.3,176.3 L 134.6,174.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 193.6,140.4 L 196.9,138.5 L 198.3,139.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 33.0 130.0\nL 35.3 130.0\nL 35.3 137.2\nL 44.0 137.2\nL 44.0 130.0\nL 46.3 130.0\nL 46.3 147.0\nL 44.0 147.0\nL 44.0 139.1\nL 35.3 139.1\nL 35.3 147.0\nL 33.0 147.0\nL 33.0 130.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 49.6 146.4\nQ 50.0 145.3, 51.0 144.7\nQ 52.0 144.1, 53.4 144.1\nQ 55.1 144.1, 56.0 145.1\nQ 57.0 146.0, 57.0 147.6\nQ 57.0 149.3, 55.7 150.8\nQ 54.5 152.4, 52.0 154.2\nL 57.1 154.2\nL 57.1 155.5\nL 49.6 155.5\nL 49.6 154.4\nQ 51.7 152.9, 52.9 151.8\nQ 54.2 150.7, 54.8 149.7\nQ 55.4 148.7, 55.4 147.7\nQ 55.4 146.6, 54.8 146.0\nQ 54.3 145.4, 53.4 145.4\nQ 52.5 145.4, 51.9 145.8\nQ 51.2 146.1, 50.8 146.9\nL 49.6 146.4\n' fill='#0000FF'/>\n<path class='atom-0' d='M 62.0 130.0\nL 67.6 139.0\nQ 68.2 139.9, 69.0 141.5\nQ 69.9 143.1, 70.0 143.2\nL 70.0 130.0\nL 72.2 130.0\nL 72.2 147.0\nL 69.9 147.0\nL 63.9 137.1\nQ 63.2 136.0, 62.5 134.7\nQ 61.8 133.4, 61.6 132.9\nL 61.6 147.0\nL 59.3 147.0\nL 59.3 130.0\nL 62.0 130.0\n' fill='#0000FF'/>\n<path class='atom-3' d='M 189.1 62.8\nQ 189.1 58.8, 191.1 56.5\nQ 193.1 54.2, 196.9 54.2\nQ 200.7 54.2, 202.7 56.5\nQ 204.7 58.8, 204.7 62.8\nQ 204.7 67.0, 202.7 69.3\nQ 200.6 71.6, 196.9 71.6\nQ 193.2 71.6, 191.1 69.3\nQ 189.1 67.0, 189.1 62.8\nM 196.9 69.7\nQ 199.5 69.7, 200.9 68.0\nQ 202.3 66.2, 202.3 62.8\nQ 202.3 59.5, 200.9 57.8\nQ 199.5 56.1, 196.9 56.1\nQ 194.3 56.1, 192.9 57.8\nQ 191.5 59.5, 191.5 62.8\nQ 191.5 66.3, 192.9 68.0\nQ 194.3 69.7, 196.9 69.7\n' fill='#FF0000'/>\n<path class='atom-4' d='M 254.7 176.4\nQ 254.7 172.3, 256.7 170.0\nQ 258.7 167.8, 262.5 167.8\nQ 266.2 167.8, 268.2 170.0\nQ 270.3 172.3, 270.3 176.4\nQ 270.3 180.5, 268.2 182.9\nQ 266.2 185.2, 262.5 185.2\nQ 258.7 185.2, 256.7 182.9\nQ 254.7 180.5, 254.7 176.4\nM 262.5 183.3\nQ 265.1 183.3, 266.4 181.6\nQ 267.9 179.8, 267.9 176.4\nQ 267.9 173.1, 266.4 171.4\nQ 265.1 169.7, 262.5 169.7\nQ 259.9 169.7, 258.5 171.4\nQ 257.1 173.0, 257.1 176.4\nQ 257.1 179.8, 258.5 181.6\nQ 259.9 183.3, 262.5 183.3\n' fill='#FF0000'/>\n<path class='atom-4' d='M 272.9 167.9\nL 275.2 167.9\nL 275.2 175.2\nL 283.9 175.2\nL 283.9 167.9\nL 286.2 167.9\nL 286.2 184.9\nL 283.9 184.9\nL 283.9 177.1\nL 275.2 177.1\nL 275.2 184.9\nL 272.9 184.9\nL 272.9 167.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -1.6199,
          "y": 0.409,
          "z": 0.1524,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.5347,
          "y": -0.5604,
          "z": -0.0905,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.8281,
          "y": 0.1128,
          "z": -0.0127,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 3,
          "sym": "O",
          "x": 1.0483,
          "y": 1.2922,
          "z": 0.2166,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 4,
          "sym": "O",
          "x": 1.8434,
          "y": -0.7458,
          "z": -0.2302,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 5,
          "sym": "H",
          "x": -1.4505,
          "y": 0.8537,
          "z": 1.0574,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 6,
          "sym": "H",
          "x": -1.5183,
          "y": 1.173,
          "z": -0.5194,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "H",
          "x": -0.6597,
          "y": -0.9945,
          "z": -1.0866,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": -0.5844,
          "y": -1.3492,
          "z": 0.6654,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": 2.6477,
          "y": -0.1907,
          "z": -0.1524,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "DOUBLE"
        },
        {
          "source": 2,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 9,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "ala",
    "nameEn": "Alanine",
    "nameZh": "丙胺酸",
    "code3": "Ala",
    "code1": "A",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "N[C@@H](C)C(=O)O",
    "formula": "C3H7NO2",
    "mw": 89.09,
    "pI": 6.01,
    "pK1": 2.34,
    "pK2": 9.69,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH3",
    "sideChainGroup": "甲基 (Methyl group)",
    "chiralCenters": 1,
    "absorption": "無顯著紫外光吸收",
    "mnemonicCode": "A 代表 Alanine。開頭字母 A，最經典的單一甲基側鏈。",
    "mnemonicFormula": "「丙」代表 3 個碳（骨架 2 碳 + 側鏈 1 碳），側鏈為一個甲基 -CH3。",
    "examNotes": [
      "⭐【螺旋形成王者 (Alpha-helix former)】：Alanine 的甲基側鏈體積適中、無電荷、位阻小，是形成穩定 $\u0007lpha$-螺旋傾向最高的胺基酸！",
      "⭐【葡萄糖-丙胺酸循環 (Cahill cycle)】：肌肉劇烈運動產生氨 (NH3) 與丙酮酸，經轉氨酶合成 Ala 運至肝臟，肝臟脫氨重新合成葡萄糖並將氨排入尿素循環。",
      "⭐【丙胺酸轉氨酶 (ALT/GPT)】：肝功能檢驗核心指標之一，催化 Ala 與 $\u0007lpha$-酮戊二酸的轉氨反應。"
    ],
    "functions": "參與能量代謝與氮運輸、維持血糖水平、蛋白質結構核心穩定元件。",
    "tags": [
      "α-螺旋促進者",
      "轉氨基代謝",
      "非極性",
      "甲基側鏈"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-0 atom-1' d='M 238.5,182.1 L 219.3,148.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 219.3,148.8 L 200.0,115.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 201.7,112.1 L 202.2,112.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 203.3,108.7 L 204.3,109.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 204.9,105.3 L 206.4,106.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 206.6,101.9 L 208.5,103.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 208.2,98.5 L 210.6,99.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 209.8,95.1 L 212.8,96.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 211.5,91.7 L 214.9,93.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 213.1,88.4 L 217.0,90.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 214.7,85.0 L 219.1,87.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 216.4,81.6 L 221.3,84.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 218.0,78.2 L 223.4,81.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 219.6,74.8 L 225.5,78.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 221.3,71.4 L 227.6,75.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 222.9,68.0 L 229.7,71.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 224.5,64.6 L 231.9,68.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 226.2,61.2 L 234.0,65.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 227.8,57.8 L 236.1,62.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 229.4,54.4 L 238.2,59.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 231.1,51.0 L 240.3,56.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 232.7,47.6 L 242.5,53.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 234.3,44.2 L 244.6,50.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 236.0,40.9 L 246.7,47.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 237.6,37.5 L 248.8,43.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 239.2,34.1 L 251.0,40.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-1 atom-3' d='M 200.0,115.5 L 109.9,115.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 117.7,115.5 L 97.6,80.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 97.6,80.7 L 77.5,45.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 106.0,122.3 L 85.9,87.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 85.9,87.5 L 65.8,52.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 109.9,115.5 L 90.7,148.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 90.7,148.7 L 71.5,182.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 201.0,117.2 L 200.0,115.5 L 195.5,115.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 114.4,115.5 L 109.9,115.5 L 108.9,117.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 241.3 185.1\nL 246.9 194.1\nQ 247.5 194.9, 248.3 196.6\nQ 249.2 198.2, 249.3 198.3\nL 249.3 185.1\nL 251.5 185.1\nL 251.5 202.0\nL 249.2 202.0\nL 243.2 192.2\nQ 242.5 191.1, 241.8 189.7\nQ 241.1 188.4, 240.9 188.0\nL 240.9 202.0\nL 238.7 202.0\nL 238.7 185.1\nL 241.3 185.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 254.8 185.1\nL 257.1 185.1\nL 257.1 192.3\nL 265.8 192.3\nL 265.8 185.1\nL 268.1 185.1\nL 268.1 202.0\nL 265.8 202.0\nL 265.8 194.2\nL 257.1 194.2\nL 257.1 202.0\nL 254.8 202.0\nL 254.8 185.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 271.4 201.5\nQ 271.8 200.4, 272.8 199.8\nQ 273.8 199.2, 275.1 199.2\nQ 276.8 199.2, 277.8 200.1\nQ 278.7 201.0, 278.7 202.7\nQ 278.7 204.3, 277.5 205.9\nQ 276.3 207.4, 273.8 209.3\nL 278.9 209.3\nL 278.9 210.5\nL 271.4 210.5\nL 271.4 209.5\nQ 273.5 208.0, 274.7 206.9\nQ 276.0 205.8, 276.6 204.8\nQ 277.2 203.8, 277.2 202.7\nQ 277.2 201.7, 276.6 201.1\nQ 276.1 200.5, 275.1 200.5\nQ 274.2 200.5, 273.6 200.8\nQ 273.0 201.2, 272.6 202.0\nL 271.4 201.5\n' fill='#0000FF'/>\n<path class='atom-4' d='M 57.0 37.5\nQ 57.0 33.4, 59.1 31.1\nQ 61.1 28.9, 64.8 28.9\nQ 68.6 28.9, 70.6 31.1\nQ 72.6 33.4, 72.6 37.5\nQ 72.6 41.6, 70.6 44.0\nQ 68.6 46.3, 64.8 46.3\nQ 61.1 46.3, 59.1 44.0\nQ 57.0 41.6, 57.0 37.5\nM 64.8 44.4\nQ 67.4 44.4, 68.8 42.7\nQ 70.2 40.9, 70.2 37.5\nQ 70.2 34.2, 68.8 32.5\nQ 67.4 30.8, 64.8 30.8\nQ 62.3 30.8, 60.8 32.5\nQ 59.4 34.1, 59.4 37.5\nQ 59.4 40.9, 60.8 42.7\nQ 62.3 44.4, 64.8 44.4\n' fill='#FF0000'/>\n<path class='atom-5' d='M 40.3 185.2\nL 42.6 185.2\nL 42.6 192.4\nL 51.3 192.4\nL 51.3 185.2\nL 53.6 185.2\nL 53.6 202.1\nL 51.3 202.1\nL 51.3 194.3\nL 42.6 194.3\nL 42.6 202.1\nL 40.3 202.1\nL 40.3 185.2\n' fill='#FF0000'/>\n<path class='atom-5' d='M 57.0 193.6\nQ 57.0 189.5, 59.1 187.2\nQ 61.1 185.0, 64.8 185.0\nQ 68.6 185.0, 70.6 187.2\nQ 72.6 189.5, 72.6 193.6\nQ 72.6 197.7, 70.6 200.1\nQ 68.6 202.4, 64.8 202.4\nQ 61.1 202.4, 59.1 200.1\nQ 57.0 197.8, 57.0 193.6\nM 64.8 200.5\nQ 67.4 200.5, 68.8 198.8\nQ 70.2 197.0, 70.2 193.6\nQ 70.2 190.3, 68.8 188.6\nQ 67.4 186.9, 64.8 186.9\nQ 62.3 186.9, 60.8 188.6\nQ 59.4 190.2, 59.4 193.6\nQ 59.4 197.0, 60.8 198.8\nQ 62.3 200.5, 64.8 200.5\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 235.1,36.4 L 255.1,47.9 L 210.0,126.0 L 190.0,114.4 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='245.1' cy='42.2' rx='18.0' ry='18.0' class='atom-2'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 238.5,186.8 L 219.3,153.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 219.3,153.5 L 200.0,120.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 201.7,116.8 L 202.2,117.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 203.3,113.4 L 204.3,114.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 204.9,110.0 L 206.4,110.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 206.6,106.6 L 208.5,107.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 208.2,103.3 L 210.6,104.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 209.8,99.9 L 212.8,101.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 211.5,96.5 L 214.9,98.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 213.1,93.1 L 217.0,95.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 214.7,89.7 L 219.1,92.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 216.4,86.3 L 221.3,89.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 218.0,82.9 L 223.4,86.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 219.6,79.5 L 225.5,82.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 221.3,76.1 L 227.6,79.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 222.9,72.7 L 229.7,76.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 224.5,69.3 L 231.9,73.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 226.2,65.9 L 234.0,70.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 227.8,62.5 L 236.1,67.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 229.4,59.1 L 238.2,64.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 231.1,55.8 L 240.3,61.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 232.7,52.4 L 242.5,58.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 234.3,49.0 L 244.6,54.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 236.0,45.6 L 246.7,51.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 237.6,42.2 L 248.8,48.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 239.2,38.8 L 251.0,45.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-1 atom-3' d='M 200.0,120.2 L 109.9,120.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 117.7,120.2 L 97.6,85.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 97.6,85.4 L 77.5,50.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 106.0,127.0 L 85.9,92.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 85.9,92.2 L 65.8,57.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 109.9,120.2 L 90.7,153.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 90.7,153.5 L 71.5,186.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 201.0,121.9 L 200.0,120.2 L 195.5,120.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 114.4,120.2 L 109.9,120.2 L 108.9,121.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 241.3 189.8\nL 246.9 198.8\nQ 247.5 199.7, 248.3 201.3\nQ 249.2 202.9, 249.3 203.0\nL 249.3 189.8\nL 251.5 189.8\nL 251.5 206.8\nL 249.2 206.8\nL 243.2 196.9\nQ 242.5 195.8, 241.8 194.5\nQ 241.1 193.1, 240.9 192.7\nL 240.9 206.8\nL 238.7 206.8\nL 238.7 189.8\nL 241.3 189.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 254.8 189.8\nL 257.1 189.8\nL 257.1 197.0\nL 265.8 197.0\nL 265.8 189.8\nL 268.1 189.8\nL 268.1 206.8\nL 265.8 206.8\nL 265.8 198.9\nL 257.1 198.9\nL 257.1 206.8\nL 254.8 206.8\nL 254.8 189.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 271.4 206.2\nQ 271.8 205.1, 272.8 204.5\nQ 273.8 203.9, 275.1 203.9\nQ 276.8 203.9, 277.8 204.8\nQ 278.7 205.8, 278.7 207.4\nQ 278.7 209.1, 277.5 210.6\nQ 276.3 212.2, 273.8 214.0\nL 278.9 214.0\nL 278.9 215.3\nL 271.4 215.3\nL 271.4 214.2\nQ 273.5 212.7, 274.7 211.6\nQ 276.0 210.5, 276.6 209.5\nQ 277.2 208.5, 277.2 207.5\nQ 277.2 206.4, 276.6 205.8\nQ 276.1 205.2, 275.1 205.2\nQ 274.2 205.2, 273.6 205.5\nQ 273.0 205.9, 272.6 206.7\nL 271.4 206.2\n' fill='#0000FF'/>\n<path class='atom-4' d='M 57.0 42.2\nQ 57.0 38.1, 59.1 35.9\nQ 61.1 33.6, 64.8 33.6\nQ 68.6 33.6, 70.6 35.9\nQ 72.6 38.1, 72.6 42.2\nQ 72.6 46.3, 70.6 48.7\nQ 68.6 51.0, 64.8 51.0\nQ 61.1 51.0, 59.1 48.7\nQ 57.0 46.4, 57.0 42.2\nM 64.8 49.1\nQ 67.4 49.1, 68.8 47.4\nQ 70.2 45.6, 70.2 42.2\nQ 70.2 38.9, 68.8 37.2\nQ 67.4 35.5, 64.8 35.5\nQ 62.3 35.5, 60.8 37.2\nQ 59.4 38.9, 59.4 42.2\nQ 59.4 45.6, 60.8 47.4\nQ 62.3 49.1, 64.8 49.1\n' fill='#FF0000'/>\n<path class='atom-5' d='M 40.3 189.9\nL 42.6 189.9\nL 42.6 197.1\nL 51.3 197.1\nL 51.3 189.9\nL 53.6 189.9\nL 53.6 206.9\nL 51.3 206.9\nL 51.3 199.0\nL 42.6 199.0\nL 42.6 206.9\nL 40.3 206.9\nL 40.3 189.9\n' fill='#FF0000'/>\n<path class='atom-5' d='M 57.0 198.3\nQ 57.0 194.2, 59.1 192.0\nQ 61.1 189.7, 64.8 189.7\nQ 68.6 189.7, 70.6 192.0\nQ 72.6 194.2, 72.6 198.3\nQ 72.6 202.4, 70.6 204.8\nQ 68.6 207.1, 64.8 207.1\nQ 61.1 207.1, 59.1 204.8\nQ 57.0 202.5, 57.0 198.3\nM 64.8 205.2\nQ 67.4 205.2, 68.8 203.5\nQ 70.2 201.7, 70.2 198.3\nQ 70.2 195.0, 68.8 193.3\nQ 67.4 191.6, 64.8 191.6\nQ 62.3 191.6, 60.8 193.3\nQ 59.4 195.0, 59.4 198.3\nQ 59.4 201.7, 60.8 203.5\nQ 62.3 205.2, 64.8 205.2\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -0.7325,
          "y": 1.5304,
          "z": 0.2584,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.1399,
          "y": 0.1942,
          "z": 0.4937,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -1.1578,
          "y": -0.8763,
          "z": 0.1252,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 1.1451,
          "y": 0.0334,
          "z": -0.3251,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 4,
          "sym": "O",
          "x": 1.6385,
          "y": 0.8673,
          "z": -1.0702,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 5,
          "sym": "O",
          "x": 1.7564,
          "y": -1.1517,
          "z": -0.1317,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 6,
          "sym": "H",
          "x": -0.0101,
          "y": 2.2317,
          "z": 0.4388,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "H",
          "x": -0.9239,
          "y": 1.6252,
          "z": -0.7414,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": 0.1247,
          "y": 0.1227,
          "z": 1.5541,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -1.3969,
          "y": -0.8516,
          "z": -0.9442,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -0.7722,
          "y": -1.8767,
          "z": 0.3497,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -2.0888,
          "y": -0.7467,
          "z": 0.6878,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": 2.5573,
          "y": -1.1019,
          "z": -0.695,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "DOUBLE"
        },
        {
          "source": 3,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 12,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "val",
    "nameEn": "Valine",
    "nameZh": "纈胺酸",
    "code3": "Val",
    "code1": "V",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](C(C)C)C(=O)O",
    "formula": "C5H11NO2",
    "mw": 117.15,
    "pI": 5.96,
    "pK1": 2.32,
    "pK2": 9.62,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH(CH3)2",
    "sideChainGroup": "異丙基 (Isopropyl group)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "V 代表 Valine，側鏈分支形狀正好就是英文字母「V」！",
    "mnemonicFormula": "V 字母形狀的分支 = 異丙基 -CH(CH3)2。是人體無法自行合成的必需胺基酸。",
    "examNotes": [
      "⭐【支鏈胺基酸 (BCAA)】：與 Leucine、Isoleucine 合稱 BCAA，直接在骨骼肌中代謝供能。",
      "⭐【鐮刀型紅血球貧血症 (Sickle cell)】：經典分子遺傳病！血紅素 $\beta$ 鏈第 6 位的 Glutamate (E, 親水負電) 突變為 Valine (V, 疏水)，造成去氧血紅素形成疏水黏性斑塊，聚合成纖維並使紅血球變形破裂！",
      "⭐【強烈疏水核心】：常埋於球狀蛋白質內部，提供疏水驅動力。"
    ],
    "functions": "肌肉組織修復修補、氮平衡調節、支鏈代謝供能。",
    "tags": [
      "必需胺基酸",
      "支鏈胺基酸 BCAA",
      "鐮刀型貧血",
      "形狀似V"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 147.4,98.4 L 148.1,98.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 147.0,94.6 L 148.4,94.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.7,90.9 L 148.8,90.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.3,87.1 L 149.1,87.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.0,83.4 L 149.5,83.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.6,79.6 L 149.8,79.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.3,75.9 L 150.2,75.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.0,72.1 L 150.5,72.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.6,68.3 L 150.9,68.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.3,64.6 L 151.2,64.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.9,60.8 L 151.5,60.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.6,57.1 L 151.9,57.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.2,53.3 L 152.2,53.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 142.9,49.6 L 152.6,49.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 142.5,45.8 L 152.9,45.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 147.7,102.2 L 87.6,136.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 87.6,136.9 L 27.5,102.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 87.6,136.9 L 87.6,206.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-1 atom-5' d='M 147.7,102.2 L 207.9,136.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 202.7,133.9 L 202.7,164.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 202.7,164.7 L 202.7,195.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 213.1,133.9 L 213.1,164.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 213.1,164.7 L 213.1,195.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 207.9,136.9 L 232.9,122.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 232.9,122.4 L 257.9,108.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 144.7,103.9 L 147.7,102.2 L 150.7,103.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 204.9,135.1 L 207.9,136.9 L 209.1,136.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 144.0 24.2\nL 149.5 33.2\nQ 150.1 34.1, 151.0 35.7\nQ 151.9 37.3, 151.9 37.4\nL 151.9 24.2\nL 154.2 24.2\nL 154.2 41.2\nL 151.8 41.2\nL 145.9 31.4\nQ 145.2 30.2, 144.4 28.9\nQ 143.7 27.6, 143.5 27.2\nL 143.5 41.2\nL 141.3 41.2\nL 141.3 24.2\nL 144.0 24.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 157.4 24.2\nL 159.7 24.2\nL 159.7 31.5\nL 168.4 31.5\nL 168.4 24.2\nL 170.7 24.2\nL 170.7 41.2\nL 168.4 41.2\nL 168.4 33.4\nL 159.7 33.4\nL 159.7 41.2\nL 157.4 41.2\nL 157.4 24.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 174.0 40.6\nQ 174.5 39.6, 175.4 39.0\nQ 176.4 38.4, 177.8 38.4\nQ 179.5 38.4, 180.4 39.3\nQ 181.4 40.2, 181.4 41.8\nQ 181.4 43.5, 180.1 45.1\nQ 178.9 46.6, 176.4 48.5\nL 181.6 48.5\nL 181.6 49.7\nL 174.0 49.7\nL 174.0 48.7\nQ 176.1 47.2, 177.3 46.1\nQ 178.6 45.0, 179.2 44.0\nQ 179.8 43.0, 179.8 41.9\nQ 179.8 40.8, 179.3 40.2\nQ 178.7 39.6, 177.8 39.6\nQ 176.9 39.6, 176.3 40.0\nQ 175.7 40.4, 175.2 41.2\nL 174.0 40.6\n' fill='#0000FF'/>\n<path class='atom-6' d='M 200.1 206.4\nQ 200.1 202.3, 202.1 200.0\nQ 204.1 197.7, 207.9 197.7\nQ 211.6 197.7, 213.6 200.0\nQ 215.7 202.3, 215.7 206.4\nQ 215.7 210.5, 213.6 212.8\nQ 211.6 215.2, 207.9 215.2\nQ 204.1 215.2, 202.1 212.8\nQ 200.1 210.5, 200.1 206.4\nM 207.9 213.2\nQ 210.5 213.2, 211.8 211.5\nQ 213.3 209.8, 213.3 206.4\nQ 213.3 203.0, 211.8 201.3\nQ 210.5 199.6, 207.9 199.6\nQ 205.3 199.6, 203.9 201.3\nQ 202.5 203.0, 202.5 206.4\nQ 202.5 209.8, 203.9 211.5\nQ 205.3 213.2, 207.9 213.2\n' fill='#FF0000'/>\n<path class='atom-7' d='M 260.2 102.2\nQ 260.2 98.1, 262.2 95.8\nQ 264.2 93.6, 268.0 93.6\nQ 271.8 93.6, 273.8 95.8\nQ 275.8 98.1, 275.8 102.2\nQ 275.8 106.3, 273.8 108.7\nQ 271.7 111.0, 268.0 111.0\nQ 264.2 111.0, 262.2 108.7\nQ 260.2 106.4, 260.2 102.2\nM 268.0 109.1\nQ 270.6 109.1, 272.0 107.4\nQ 273.4 105.6, 273.4 102.2\nQ 273.4 98.9, 272.0 97.2\nQ 270.6 95.5, 268.0 95.5\nQ 265.4 95.5, 264.0 97.2\nQ 262.6 98.8, 262.6 102.2\nQ 262.6 105.6, 264.0 107.4\nQ 265.4 109.1, 268.0 109.1\n' fill='#FF0000'/>\n<path class='atom-7' d='M 278.4 93.8\nL 280.7 93.8\nL 280.7 101.0\nL 289.4 101.0\nL 289.4 93.8\nL 291.7 93.8\nL 291.7 110.8\nL 289.4 110.8\nL 289.4 102.9\nL 280.7 102.9\nL 280.7 110.8\nL 278.4 110.8\nL 278.4 93.8\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 150.1,93.5 L 158.6,108.2 L 105.6,138.7 L 97.2,133.9 L 97.2,124.1 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 44.2,93.5 L 97.2,124.1 L 97.2,133.9 L 88.7,138.7 L 35.8,108.2 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-2 atom-4' d='M 97.2,133.9 L 105.6,138.7 L 105.6,199.9 L 88.7,199.9 L 88.7,138.7 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='97.2' cy='133.9' rx='13.2' ry='13.2' class='atom-2'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='40.0' cy='100.8' rx='13.2' ry='13.2' class='atom-3'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='97.2' cy='199.9' rx='13.2' ry='13.2' class='atom-4'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 154.0,97.0 L 154.7,97.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 153.6,93.2 L 155.0,93.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 153.3,89.5 L 155.4,89.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 152.9,85.7 L 155.7,85.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 152.6,81.9 L 156.1,81.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 152.2,78.1 L 156.5,78.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.9,74.3 L 156.8,74.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.5,70.5 L 157.2,70.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.1,66.7 L 157.5,66.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.8,62.9 L 157.9,62.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.4,59.1 L 158.2,59.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.1,55.3 L 158.6,55.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.7,51.5 L 158.9,51.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.4,47.7 L 159.3,47.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 154.3,100.8 L 97.2,133.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 97.2,133.9 L 40.0,100.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 97.2,133.9 L 97.2,199.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-1 atom-5' d='M 154.3,100.8 L 211.5,133.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 206.5,131.0 L 206.5,160.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 206.5,160.0 L 206.5,189.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 216.5,131.0 L 216.5,160.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 216.5,160.0 L 216.5,189.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 211.5,133.9 L 235.1,120.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 235.1,120.2 L 258.7,106.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 151.5,102.5 L 154.3,100.8 L 157.2,102.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 208.6,132.2 L 211.5,133.9 L 212.7,133.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 150.6 26.3\nL 156.1 35.3\nQ 156.7 36.2, 157.6 37.8\nQ 158.5 39.4, 158.5 39.5\nL 158.5 26.3\nL 160.8 26.3\nL 160.8 43.3\nL 158.4 43.3\nL 152.5 33.5\nQ 151.8 32.3, 151.0 31.0\nQ 150.3 29.7, 150.1 29.3\nL 150.1 43.3\nL 147.9 43.3\nL 147.9 26.3\nL 150.6 26.3\n' fill='#0000FF'/>\n<path class='atom-0' d='M 164.0 26.3\nL 166.3 26.3\nL 166.3 33.6\nL 175.0 33.6\nL 175.0 26.3\nL 177.3 26.3\nL 177.3 43.3\nL 175.0 43.3\nL 175.0 35.5\nL 166.3 35.5\nL 166.3 43.3\nL 164.0 43.3\nL 164.0 26.3\n' fill='#0000FF'/>\n<path class='atom-0' d='M 180.6 42.7\nQ 181.1 41.7, 182.0 41.1\nQ 183.0 40.5, 184.4 40.5\nQ 186.1 40.5, 187.0 41.4\nQ 188.0 42.3, 188.0 43.9\nQ 188.0 45.6, 186.7 47.2\nQ 185.5 48.7, 183.0 50.6\nL 188.2 50.6\nL 188.2 51.8\nL 180.6 51.8\nL 180.6 50.8\nQ 182.7 49.3, 183.9 48.2\nQ 185.2 47.1, 185.8 46.1\nQ 186.4 45.1, 186.4 44.0\nQ 186.4 43.0, 185.9 42.3\nQ 185.3 41.7, 184.4 41.7\nQ 183.5 41.7, 182.9 42.1\nQ 182.3 42.5, 181.8 43.3\nL 180.6 42.7\n' fill='#0000FF'/>\n<path class='atom-6' d='M 203.7 199.9\nQ 203.7 195.8, 205.7 193.6\nQ 207.7 191.3, 211.5 191.3\nQ 215.3 191.3, 217.3 193.6\nQ 219.3 195.8, 219.3 199.9\nQ 219.3 204.0, 217.3 206.4\nQ 215.2 208.7, 211.5 208.7\nQ 207.8 208.7, 205.7 206.4\nQ 203.7 204.1, 203.7 199.9\nM 211.5 206.8\nQ 214.1 206.8, 215.5 205.1\nQ 216.9 203.3, 216.9 199.9\nQ 216.9 196.6, 215.5 194.9\nQ 214.1 193.2, 211.5 193.2\nQ 208.9 193.2, 207.5 194.9\nQ 206.1 196.6, 206.1 199.9\nQ 206.1 203.3, 207.5 205.1\nQ 208.9 206.8, 211.5 206.8\n' fill='#FF0000'/>\n<path class='atom-7' d='M 260.9 100.9\nQ 260.9 96.8, 262.9 94.5\nQ 264.9 92.3, 268.7 92.3\nQ 272.4 92.3, 274.5 94.5\nQ 276.5 96.8, 276.5 100.9\nQ 276.5 105.0, 274.4 107.4\nQ 272.4 109.7, 268.7 109.7\nQ 264.9 109.7, 262.9 107.4\nQ 260.9 105.0, 260.9 100.9\nM 268.7 107.8\nQ 271.3 107.8, 272.7 106.1\nQ 274.1 104.3, 274.1 100.9\nQ 274.1 97.6, 272.7 95.9\nQ 271.3 94.2, 268.7 94.2\nQ 266.1 94.2, 264.7 95.9\nQ 263.3 97.5, 263.3 100.9\nQ 263.3 104.3, 264.7 106.1\nQ 266.1 107.8, 268.7 107.8\n' fill='#FF0000'/>\n<path class='atom-7' d='M 279.1 92.4\nL 281.4 92.4\nL 281.4 99.7\nL 290.1 99.7\nL 290.1 92.4\nL 292.4 92.4\nL 292.4 109.4\nL 290.1 109.4\nL 290.1 101.6\nL 281.4 101.6\nL 281.4 109.4\nL 279.1 109.4\nL 279.1 92.4\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 0.3145,
          "y": 1.1346,
          "z": -1.4047,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 0.6123,
          "y": 0.6392,
          "z": -0.0427,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.5394,
          "y": -0.2318,
          "z": 0.5127,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": -0.8353,
          "y": -1.459,
          "z": -0.3577,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -1.8216,
          "y": 0.585,
          "z": 0.7092,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": 1.9732,
          "y": -0.0817,
          "z": -0.042,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 6,
          "sym": "O",
          "x": 2.8451,
          "y": 0.0199,
          "z": -0.8939,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "O",
          "x": 2.2093,
          "y": -0.8042,
          "z": 1.0709,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": 1.1768,
          "y": 1.5099,
          "z": -1.8078,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -0.3434,
          "y": 1.9092,
          "z": -1.3495,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": 0.7509,
          "y": 1.5137,
          "z": 0.6061,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.246,
          "y": -0.6011,
          "z": 1.5041,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -1.1984,
          "y": -1.1753,
          "z": -1.351,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 0.0568,
          "y": -2.0802,
          "z": -0.4852,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -1.6053,
          "y": -2.0825,
          "z": 0.1099,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -2.5892,
          "y": -0.0189,
          "z": 1.2055,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -2.2361,
          "y": 0.9299,
          "z": -0.2436,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": -1.6316,
          "y": 1.4616,
          "z": 1.3374,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 3.1072,
          "y": -1.1684,
          "z": 0.9221,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 6,
          "type": "DOUBLE"
        },
        {
          "source": 5,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 18,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "leu",
    "nameEn": "Leucine",
    "nameZh": "白胺酸",
    "code3": "Leu",
    "code1": "L",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](CC(C)C)C(=O)O",
    "formula": "C6H13NO2",
    "mw": 131.17,
    "pI": 5.98,
    "pK1": 2.36,
    "pK2": 9.6,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-CH(CH3)2",
    "sideChainGroup": "異丁基 (Isobutyl group)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "L 代表 Leucine。比 Valine 多一個伸長碳橋 (-CH2-)，側鏈如同一條修長的「Leg（腿）」。",
    "mnemonicFormula": "白胺酸側鏈為異丁基，與異白胺酸（Isoleucine）互為同分異構物。",
    "examNotes": [
      "⭐【純生酮胺基酸 (Ketogenic)】：20種中僅有 Leucine (L) 與 Lysine (K) 是「純生酮」胺基酸，代謝產物只能生成乙醯輔酶A或乙醯乙酸，無法淨合成葡萄糖！",
      "⭐【白胺酸拉鍊 (Leucine Zipper)】：轉錄因子中常見的蛋白質二聚化結構域，每隔 7 個胺基酸（約 2 個 $\u0007lpha$-螺旋轉折）出現一個 Leu，利用疏水作用互相緊扣。",
      "⭐【mTORC1 活化開關】：細胞內刺激肌肉蛋白質合成（MPS）最強的信號分子。"
    ],
    "functions": "激活 mTOR 訊號途徑、刺激肌肉蛋白合成、生酮代謝供能。",
    "tags": [
      "必需胺基酸",
      "支鏈胺基酸 BCAA",
      "純生酮",
      "白胺酸拉鍊"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 170.5,125.7 L 168.7,148.8 L 164.4,148.1 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 158.2,170.5 L 166.9,172.0 L 168.7,148.8 L 164.4,148.1 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 170.5,125.7 L 125.5,88.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 125.5,88.1 L 70.5,108.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 70.5,108.3 L 25.6,70.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 70.5,108.3 L 60.5,166.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 170.5,125.7 L 225.5,105.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 229.4,108.8 L 233.7,84.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 233.7,84.0 L 238.0,59.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 220.7,107.3 L 225.0,82.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 225.0,82.5 L 229.4,57.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 225.5,105.5 L 243.2,120.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 243.2,120.3 L 260.9,135.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 168.2,123.8 L 170.5,125.7 L 173.2,124.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 127.8,90.0 L 125.5,88.1 L 122.8,89.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 222.7,106.5 L 225.5,105.5 L 226.4,106.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 156.8 175.1\nL 162.2 183.9\nQ 162.7 184.7, 163.6 186.3\nQ 164.5 187.9, 164.5 188.0\nL 164.5 175.1\nL 166.7 175.1\nL 166.7 191.7\nL 164.4 191.7\nL 158.6 182.1\nQ 157.9 180.9, 157.2 179.6\nQ 156.5 178.4, 156.3 178.0\nL 156.3 191.7\nL 154.1 191.7\nL 154.1 175.1\nL 156.8 175.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 169.9 175.1\nL 172.1 175.1\nL 172.1 182.1\nL 180.6 182.1\nL 180.6 175.1\nL 182.9 175.1\nL 182.9 191.7\nL 180.6 191.7\nL 180.6 184.0\nL 172.1 184.0\nL 172.1 191.7\nL 169.9 191.7\nL 169.9 175.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 186.1 191.1\nQ 186.5 190.0, 187.5 189.5\nQ 188.4 188.9, 189.8 188.9\nQ 191.4 188.9, 192.3 189.8\nQ 193.3 190.7, 193.3 192.3\nQ 193.3 193.9, 192.1 195.4\nQ 190.9 196.9, 188.4 198.7\nL 193.5 198.7\nL 193.5 200.0\nL 186.1 200.0\nL 186.1 198.9\nQ 188.1 197.5, 189.3 196.4\nQ 190.6 195.3, 191.1 194.3\nQ 191.7 193.4, 191.7 192.4\nQ 191.7 191.3, 191.2 190.7\nQ 190.7 190.1, 189.8 190.1\nQ 188.9 190.1, 188.3 190.5\nQ 187.7 190.8, 187.3 191.6\nL 186.1 191.1\n' fill='#0000FF'/>\n<path class='atom-7' d='M 227.9 47.9\nQ 227.9 43.9, 229.9 41.7\nQ 231.9 39.4, 235.5 39.4\nQ 239.2 39.4, 241.2 41.7\nQ 243.2 43.9, 243.2 47.9\nQ 243.2 51.9, 241.2 54.2\nQ 239.2 56.5, 235.5 56.5\nQ 231.9 56.5, 229.9 54.2\nQ 227.9 51.9, 227.9 47.9\nM 235.5 54.6\nQ 238.1 54.6, 239.4 52.9\nQ 240.8 51.2, 240.8 47.9\nQ 240.8 44.6, 239.4 43.0\nQ 238.1 41.3, 235.5 41.3\nQ 233.0 41.3, 231.6 43.0\nQ 230.3 44.6, 230.3 47.9\nQ 230.3 51.2, 231.6 52.9\nQ 233.0 54.6, 235.5 54.6\n' fill='#FF0000'/>\n<path class='atom-8' d='M 262.8 143.1\nQ 262.8 139.2, 264.8 136.9\nQ 266.7 134.7, 270.4 134.7\nQ 274.1 134.7, 276.1 136.9\nQ 278.0 139.2, 278.0 143.1\nQ 278.0 147.2, 276.0 149.5\nQ 274.1 151.7, 270.4 151.7\nQ 266.8 151.7, 264.8 149.5\nQ 262.8 147.2, 262.8 143.1\nM 270.4 149.9\nQ 273.0 149.9, 274.3 148.2\nQ 275.7 146.5, 275.7 143.1\nQ 275.7 139.9, 274.3 138.2\nQ 273.0 136.6, 270.4 136.6\nQ 267.9 136.6, 266.5 138.2\nQ 265.2 139.9, 265.2 143.1\nQ 265.2 146.5, 266.5 148.2\nQ 267.9 149.9, 270.4 149.9\n' fill='#FF0000'/>\n<path class='atom-8' d='M 280.6 134.9\nL 282.9 134.9\nL 282.9 141.9\nL 291.4 141.9\nL 291.4 134.9\nL 293.6 134.9\nL 293.6 151.5\nL 291.4 151.5\nL 291.4 143.8\nL 282.9 143.8\nL 282.9 151.5\nL 280.6 151.5\nL 280.6 134.9\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 134.0,81.3 L 180.2,119.9 L 171.0,130.9 L 131.2,97.6 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 134.0,81.3 L 131.2,97.6 L 86.2,114.1 L 79.9,108.7 L 81.3,100.6 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 41.4,67.2 L 81.3,100.6 L 79.9,108.7 L 72.1,111.6 L 32.2,78.3 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-3 atom-5' d='M 79.9,108.7 L 86.2,114.1 L 77.3,165.3 L 63.2,162.8 L 72.1,111.6 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='132.6' cy='89.4' rx='11.2' ry='11.2' class='atom-2'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='79.9' cy='108.7' rx='11.2' ry='11.2' class='atom-3'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='36.8' cy='72.7' rx='11.2' ry='11.2' class='atom-4'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='70.2' cy='164.0' rx='11.2' ry='11.2' class='atom-5'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 175.6,125.4 L 173.9,147.6 L 169.8,146.9 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 163.9,168.3 L 172.2,169.8 L 173.9,147.6 L 169.8,146.9 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 175.6,125.4 L 132.6,89.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 132.6,89.4 L 79.9,108.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 79.9,108.7 L 36.8,72.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 79.9,108.7 L 70.2,164.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 175.6,125.4 L 228.3,106.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 232.1,109.2 L 236.2,85.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 236.2,85.5 L 240.4,61.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 223.8,107.8 L 227.9,84.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 227.9,84.0 L 232.1,60.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 228.3,106.1 L 245.3,120.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 245.3,120.3 L 262.2,134.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 173.5,123.6 L 175.6,125.4 L 178.3,124.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 134.7,91.2 L 132.6,89.4 L 129.9,90.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 225.7,107.1 L 228.3,106.1 L 229.2,106.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 162.5 172.8\nL 167.7 181.2\nQ 168.2 182.0, 169.0 183.5\nQ 169.9 185.0, 169.9 185.1\nL 169.9 172.8\nL 172.0 172.8\nL 172.0 188.7\nL 169.9 188.7\nL 164.3 179.4\nQ 163.6 178.4, 162.9 177.1\nQ 162.2 175.9, 162.0 175.5\nL 162.0 188.7\nL 160.0 188.7\nL 160.0 172.8\nL 162.5 172.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 175.1 172.8\nL 177.2 172.8\nL 177.2 179.5\nL 185.3 179.5\nL 185.3 172.8\nL 187.5 172.8\nL 187.5 188.7\nL 185.3 188.7\nL 185.3 181.3\nL 177.2 181.3\nL 177.2 188.7\nL 175.1 188.7\nL 175.1 172.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 190.6 188.1\nQ 191.0 187.1, 191.9 186.6\nQ 192.8 186.0, 194.1 186.0\nQ 195.7 186.0, 196.6 186.8\nQ 197.5 187.7, 197.5 189.2\nQ 197.5 190.8, 196.3 192.2\nQ 195.2 193.7, 192.8 195.4\nL 197.7 195.4\nL 197.7 196.6\nL 190.6 196.6\nL 190.6 195.6\nQ 192.5 194.2, 193.7 193.2\nQ 194.9 192.1, 195.4 191.2\nQ 196.0 190.3, 196.0 189.3\nQ 196.0 188.3, 195.5 187.7\nQ 195.0 187.2, 194.1 187.2\nQ 193.3 187.2, 192.7 187.5\nQ 192.1 187.9, 191.7 188.6\nL 190.6 188.1\n' fill='#0000FF'/>\n<path class='atom-7' d='M 230.7 50.9\nQ 230.7 47.1, 232.6 44.9\nQ 234.4 42.8, 238.0 42.8\nQ 241.5 42.8, 243.4 44.9\nQ 245.3 47.1, 245.3 50.9\nQ 245.3 54.7, 243.4 56.9\nQ 241.4 59.1, 238.0 59.1\nQ 234.5 59.1, 232.6 56.9\nQ 230.7 54.8, 230.7 50.9\nM 238.0 57.3\nQ 240.4 57.3, 241.7 55.7\nQ 243.0 54.1, 243.0 50.9\nQ 243.0 47.8, 241.7 46.2\nQ 240.4 44.6, 238.0 44.6\nQ 235.5 44.6, 234.2 46.2\nQ 232.9 47.7, 232.9 50.9\nQ 232.9 54.1, 234.2 55.7\nQ 235.5 57.3, 238.0 57.3\n' fill='#FF0000'/>\n<path class='atom-8' d='M 264.1 142.2\nQ 264.1 138.3, 266.0 136.2\nQ 267.9 134.1, 271.4 134.1\nQ 274.9 134.1, 276.8 136.2\nQ 278.7 138.3, 278.7 142.2\nQ 278.7 146.0, 276.8 148.2\nQ 274.9 150.4, 271.4 150.4\nQ 267.9 150.4, 266.0 148.2\nQ 264.1 146.0, 264.1 142.2\nM 271.4 148.6\nQ 273.8 148.6, 275.1 147.0\nQ 276.4 145.3, 276.4 142.2\nQ 276.4 139.0, 275.1 137.5\nQ 273.8 135.9, 271.4 135.9\nQ 269.0 135.9, 267.6 137.4\nQ 266.3 139.0, 266.3 142.2\nQ 266.3 145.4, 267.6 147.0\nQ 269.0 148.6, 271.4 148.6\n' fill='#FF0000'/>\n<path class='atom-8' d='M 281.2 134.3\nL 283.3 134.3\nL 283.3 141.0\nL 291.4 141.0\nL 291.4 134.3\nL 293.6 134.3\nL 293.6 150.1\nL 291.4 150.1\nL 291.4 142.8\nL 283.3 142.8\nL 283.3 150.1\nL 281.2 150.1\nL 281.2 134.3\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 0.6417,
          "y": 0.7254,
          "z": -1.6818,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 0.9871,
          "y": 0.4928,
          "z": -0.2625,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.2667,
          "y": -0.7449,
          "z": 0.2984,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": -1.2619,
          "y": -0.6538,
          "z": 0.4978,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -1.6644,
          "y": 0.5047,
          "z": 1.4102,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": -2.0512,
          "y": -0.6048,
          "z": -0.8093,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": 2.5079,
          "y": 0.312,
          "z": -0.1333,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "O",
          "x": 3.3053,
          "y": 0.1954,
          "z": -1.0522,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "O",
          "x": 2.9378,
          "y": 0.3167,
          "z": 1.144,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": 0.9732,
          "y": -0.0748,
          "z": -2.2256,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": 1.2043,
          "y": 1.5072,
          "z": -2.0241,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": 0.7267,
          "y": 1.3953,
          "z": 0.2997,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": 0.7036,
          "y": -0.9894,
          "z": 1.2766,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 0.4911,
          "y": -1.6151,
          "z": -0.3344,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -1.5574,
          "y": -1.5817,
          "z": 1.0069,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -1.4953,
          "y": 1.4755,
          "z": 0.9337,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -1.0989,
          "y": 0.4784,
          "z": 2.3474,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": -2.7288,
          "y": 0.4423,
          "z": 1.6617,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": -3.1179,
          "y": -0.7615,
          "z": -0.6133,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": -1.7227,
          "y": -1.3906,
          "z": -1.4971,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": -1.956,
          "y": 0.362,
          "z": -1.3118,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": 3.9093,
          "y": 0.2088,
          "z": 1.0691,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "DOUBLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 21,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "ile",
    "nameEn": "Isoleucine",
    "nameZh": "異白胺酸",
    "code3": "Ile",
    "code1": "I",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H]([C@@H](C)CC)C(=O)O",
    "formula": "C6H13NO2",
    "mw": 131.17,
    "pI": 6.02,
    "pK1": 2.36,
    "pK2": 9.68,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH(CH3)-CH2-CH3",
    "sideChainGroup": "第二丁基 (sec-Butyl group)",
    "chiralCenters": 2,
    "absorption": "無",
    "mnemonicCode": "I 代表 Isoleucine。與 Leucine 互為異構體（Isomer）。",
    "mnemonicFormula": "Iso（異構）白胺酸，側鏈分支在 $\beta$-碳上，形成第二丁基。",
    "examNotes": [
      "⭐【雙手性中心 (Two Chiral Centers)】：20種胺基酸中唯二含有兩個手性中心的胺基酸之一（另一個為 Threonine 酥胺酸）！其 $\u0007lpha$-碳與 $\beta$-碳均為手性碳。",
      "⭐【生糖兼生酮 (Glucogenic & Ketogenic)】：代謝後可生成琥珀醯輔酶A（生糖）與乙醯輔酶A（生酮）。",
      "⭐【支鏈疏水性】：高度疏水，常深埋於蛋白質內部疏水核心。"
    ],
    "functions": "肌肉代謝能量來源、血紅蛋白合成、調節血糖水平。",
    "tags": [
      "必需胺基酸",
      "支鏈胺基酸 BCAA",
      "雙手性中心",
      "生糖兼生酮"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 148.6,88.3 L 149.3,88.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 148.2,84.6 L 149.6,84.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 147.9,81.0 L 150.0,81.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 147.6,77.3 L 150.3,77.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 147.2,73.7 L 150.6,73.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.9,70.0 L 151.0,70.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.5,66.3 L 151.3,66.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.2,62.7 L 151.7,62.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.8,59.0 L 152.0,59.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.5,55.3 L 152.4,55.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.2,51.7 L 152.7,51.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.8,48.0 L 153.0,48.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.5,44.4 L 153.4,44.4' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.1,40.7 L 153.7,40.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 148.9,92.0 L 93.5,123.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 90.1,122.3 L 90.4,121.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 86.7,120.7 L 87.3,119.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 83.3,119.0 L 84.2,117.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 79.9,117.4 L 81.0,115.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 76.5,115.8 L 77.9,113.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 73.1,114.1 L 74.8,111.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 69.7,112.5 L 71.7,109.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 66.3,110.8 L 68.6,106.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 62.9,109.2 L 65.5,104.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 59.5,107.6 L 62.3,102.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 56.1,105.9 L 59.2,100.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 52.7,104.3 L 56.1,98.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 49.3,102.7 L 53.0,96.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 45.9,101.0 L 49.9,94.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 42.5,99.4 L 46.7,92.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 39.1,97.8 L 43.6,89.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 35.7,96.1 L 40.5,87.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 93.5,123.9 L 93.5,187.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 93.5,187.9 L 148.9,219.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 148.9,92.0 L 204.3,123.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 199.5,121.2 L 199.5,149.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 199.5,149.2 L 199.5,177.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 209.1,121.2 L 209.1,149.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 209.1,149.2 L 209.1,177.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 204.3,123.9 L 227.1,110.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 227.1,110.8 L 249.8,97.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 146.2,93.6 L 148.9,92.0 L 151.7,93.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 96.3,122.3 L 93.5,123.9 L 93.5,127.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 93.5,184.7 L 93.5,187.9 L 96.3,189.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 201.6,122.3 L 204.3,123.9 L 205.5,123.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 145.2 19.5\nL 150.7 28.5\nQ 151.3 29.4, 152.2 31.0\nQ 153.1 32.6, 153.1 32.7\nL 153.1 19.5\nL 155.4 19.5\nL 155.4 36.5\nL 153.0 36.5\nL 147.1 26.6\nQ 146.4 25.5, 145.6 24.2\nQ 144.9 22.8, 144.7 22.4\nL 144.7 36.5\nL 142.5 36.5\nL 142.5 19.5\nL 145.2 19.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 158.6 19.5\nL 160.9 19.5\nL 160.9 26.7\nL 169.6 26.7\nL 169.6 19.5\nL 171.9 19.5\nL 171.9 36.5\nL 169.6 36.5\nL 169.6 28.6\nL 160.9 28.6\nL 160.9 36.5\nL 158.6 36.5\nL 158.6 19.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 175.2 35.9\nQ 175.7 34.8, 176.6 34.2\nQ 177.6 33.6, 179.0 33.6\nQ 180.7 33.6, 181.6 34.5\nQ 182.6 35.5, 182.6 37.1\nQ 182.6 38.8, 181.3 40.3\nQ 180.1 41.9, 177.6 43.7\nL 182.8 43.7\nL 182.8 45.0\nL 175.2 45.0\nL 175.2 43.9\nQ 177.3 42.4, 178.5 41.3\nQ 179.8 40.2, 180.4 39.2\nQ 181.0 38.2, 181.0 37.2\nQ 181.0 36.1, 180.5 35.5\nQ 179.9 34.9, 179.0 34.9\nQ 178.1 34.9, 177.5 35.3\nQ 176.9 35.6, 176.4 36.4\nL 175.2 35.9\n' fill='#0000FF'/>\n<path class='atom-7' d='M 196.5 188.0\nQ 196.5 183.9, 198.6 181.6\nQ 200.6 179.3, 204.3 179.3\nQ 208.1 179.3, 210.1 181.6\nQ 212.1 183.9, 212.1 188.0\nQ 212.1 192.1, 210.1 194.5\nQ 208.1 196.8, 204.3 196.8\nQ 200.6 196.8, 198.6 194.5\nQ 196.5 192.1, 196.5 188.0\nM 204.3 194.9\nQ 206.9 194.9, 208.3 193.1\nQ 209.7 191.4, 209.7 188.0\nQ 209.7 184.6, 208.3 183.0\nQ 206.9 181.3, 204.3 181.3\nQ 201.7 181.3, 200.3 182.9\nQ 198.9 184.6, 198.9 188.0\nQ 198.9 191.4, 200.3 193.1\nQ 201.7 194.9, 204.3 194.9\n' fill='#FF0000'/>\n<path class='atom-8' d='M 251.9 92.0\nQ 251.9 87.9, 254.0 85.6\nQ 256.0 83.4, 259.7 83.4\nQ 263.5 83.4, 265.5 85.6\nQ 267.5 87.9, 267.5 92.0\nQ 267.5 96.1, 265.5 98.5\nQ 263.5 100.8, 259.7 100.8\nQ 256.0 100.8, 254.0 98.5\nQ 251.9 96.2, 251.9 92.0\nM 259.7 98.9\nQ 262.3 98.9, 263.7 97.2\nQ 265.1 95.4, 265.1 92.0\nQ 265.1 88.7, 263.7 87.0\nQ 262.3 85.3, 259.7 85.3\nQ 257.2 85.3, 255.7 87.0\nQ 254.3 88.6, 254.3 92.0\nQ 254.3 95.4, 255.7 97.2\nQ 257.2 98.9, 259.7 98.9\n' fill='#FF0000'/>\n<path class='atom-8' d='M 270.2 83.6\nL 272.5 83.6\nL 272.5 90.8\nL 281.2 90.8\nL 281.2 83.6\nL 283.5 83.6\nL 283.5 100.5\nL 281.2 100.5\nL 281.2 92.7\nL 272.5 92.7\nL 272.5 100.5\nL 270.2 100.5\nL 270.2 83.6\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 149.9,81.2 L 157.6,94.5 L 109.4,122.4 L 101.7,117.9 L 101.7,109.0 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 53.4,81.2 L 101.7,109.0 L 101.7,117.9 L 94.0,122.4 L 45.7,94.5 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-2 atom-4' d='M 101.7,117.9 L 109.4,122.4 L 109.4,173.6 L 94.0,182.5 L 94.0,122.4 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 109.4,173.6 L 157.6,201.5 L 149.9,214.8 L 94.0,182.5 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='101.7' cy='117.9' rx='12.0' ry='12.0' class='atom-2'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='49.6' cy='87.9' rx='12.0' ry='12.0' class='atom-3'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='101.7' cy='178.1' rx='12.0' ry='12.0' class='atom-4'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='153.7' cy='208.2' rx='12.0' ry='12.0' class='atom-5'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 153.4,84.2 L 154.1,84.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 153.1,80.5 L 154.4,80.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 152.7,76.9 L 154.8,76.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 152.4,73.2 L 155.1,73.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 152.0,69.5 L 155.5,69.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.7,65.8 L 155.8,65.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.3,62.2 L 156.2,62.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.0,58.5 L 156.5,58.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.6,54.8 L 156.9,54.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.3,51.2 L 157.2,51.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.9,47.5 L 157.6,47.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.6,43.8 L 157.9,43.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.2,40.2 L 158.3,40.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 153.7,87.9 L 101.7,117.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 98.3,116.3 L 98.5,115.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 94.9,114.7 L 95.4,113.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 91.5,113.0 L 92.3,111.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 88.1,111.4 L 89.2,109.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 84.7,109.8 L 86.1,107.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 81.3,108.1 L 83.0,105.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 77.9,106.5 L 79.8,103.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 74.5,104.8 L 76.7,100.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 71.1,103.2 L 73.6,98.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 67.7,101.6 L 70.5,96.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 64.3,99.9 L 67.4,94.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 60.9,98.3 L 64.3,92.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 57.5,96.7 L 61.2,90.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 54.1,95.0 L 58.0,88.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 50.7,93.4 L 54.9,86.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 47.3,91.8 L 51.8,84.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 101.7,117.9 L 101.7,178.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 101.7,178.1 L 153.7,208.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 153.7,87.9 L 205.8,117.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 201.3,115.3 L 201.3,141.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 201.3,141.4 L 201.3,167.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 210.3,115.3 L 210.3,141.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 210.3,141.4 L 210.3,167.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 205.8,117.9 L 227.0,105.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 227.0,105.7 L 248.1,93.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 151.1,89.4 L 153.7,87.9 L 156.3,89.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 104.3,116.4 L 101.7,117.9 L 101.7,120.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 101.7,175.1 L 101.7,178.1 L 104.3,179.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 203.2,116.4 L 205.8,117.9 L 206.9,117.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 150.0 19.2\nL 155.6 28.2\nQ 156.1 29.1, 157.0 30.7\nQ 157.9 32.3, 157.9 32.4\nL 157.9 19.2\nL 160.2 19.2\nL 160.2 36.2\nL 157.9 36.2\nL 151.9 26.4\nQ 151.2 25.2, 150.4 23.9\nQ 149.7 22.6, 149.5 22.2\nL 149.5 36.2\nL 147.3 36.2\nL 147.3 19.2\nL 150.0 19.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 163.4 19.2\nL 165.7 19.2\nL 165.7 26.4\nL 174.4 26.4\nL 174.4 19.2\nL 176.7 19.2\nL 176.7 36.2\nL 174.4 36.2\nL 174.4 28.4\nL 165.7 28.4\nL 165.7 36.2\nL 163.4 36.2\nL 163.4 19.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 180.1 35.6\nQ 180.5 34.5, 181.5 34.0\nQ 182.4 33.4, 183.8 33.4\nQ 185.5 33.4, 186.4 34.3\nQ 187.4 35.2, 187.4 36.8\nQ 187.4 38.5, 186.2 40.0\nQ 184.9 41.6, 182.4 43.4\nL 187.6 43.4\nL 187.6 44.7\nL 180.0 44.7\nL 180.0 43.6\nQ 182.1 42.1, 183.4 41.0\nQ 184.6 39.9, 185.2 38.9\nQ 185.8 37.9, 185.8 36.9\nQ 185.8 35.8, 185.3 35.2\nQ 184.7 34.6, 183.8 34.6\nQ 182.9 34.6, 182.3 35.0\nQ 181.7 35.4, 181.3 36.2\nL 180.1 35.6\n' fill='#0000FF'/>\n<path class='atom-7' d='M 198.0 178.1\nQ 198.0 174.1, 200.1 171.8\nQ 202.1 169.5, 205.8 169.5\nQ 209.6 169.5, 211.6 171.8\nQ 213.6 174.1, 213.6 178.1\nQ 213.6 182.3, 211.6 184.6\nQ 209.6 186.9, 205.8 186.9\nQ 202.1 186.9, 200.1 184.6\nQ 198.0 182.3, 198.0 178.1\nM 205.8 185.0\nQ 208.4 185.0, 209.8 183.3\nQ 211.2 181.5, 211.2 178.1\nQ 211.2 174.8, 209.8 173.1\nQ 208.4 171.4, 205.8 171.4\nQ 203.2 171.4, 201.8 173.1\nQ 200.4 174.8, 200.4 178.1\nQ 200.4 181.6, 201.8 183.3\nQ 203.2 185.0, 205.8 185.0\n' fill='#FF0000'/>\n<path class='atom-8' d='M 250.1 87.9\nQ 250.1 83.8, 252.1 81.5\nQ 254.2 79.3, 257.9 79.3\nQ 261.7 79.3, 263.7 81.5\nQ 265.7 83.8, 265.7 87.9\nQ 265.7 92.0, 263.7 94.4\nQ 261.6 96.7, 257.9 96.7\nQ 254.2 96.7, 252.1 94.4\nQ 250.1 92.1, 250.1 87.9\nM 257.9 94.8\nQ 260.5 94.8, 261.9 93.1\nQ 263.3 91.3, 263.3 87.9\nQ 263.3 84.6, 261.9 82.9\nQ 260.5 81.2, 257.9 81.2\nQ 255.3 81.2, 253.9 82.9\nQ 252.5 84.5, 252.5 87.9\nQ 252.5 91.3, 253.9 93.1\nQ 255.3 94.8, 257.9 94.8\n' fill='#FF0000'/>\n<path class='atom-8' d='M 268.4 79.5\nL 270.7 79.5\nL 270.7 86.7\nL 279.4 86.7\nL 279.4 79.5\nL 281.7 79.5\nL 281.7 96.4\nL 279.4 96.4\nL 279.4 88.6\nL 270.7 88.6\nL 270.7 96.4\nL 268.4 96.4\nL 268.4 79.5\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 1.4397,
          "y": 1.6287,
          "z": 0.2484,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 1.1008,
          "y": 0.1979,
          "z": 0.4382,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.2246,
          "y": -0.1972,
          "z": -0.2729,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": -0.6765,
          "y": -1.5921,
          "z": 0.1963,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -1.3533,
          "y": 0.8363,
          "z": -0.0357,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": -2.6725,
          "y": 0.4878,
          "z": -0.7141,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": 2.3012,
          "y": -0.6351,
          "z": -0.0653,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "O",
          "x": 2.2987,
          "y": -1.5889,
          "z": -0.8248,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "O",
          "x": 3.4727,
          "y": -0.2034,
          "z": 0.4676,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": 0.8254,
          "y": 2.1976,
          "z": 0.8281,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": 2.3837,
          "y": 1.771,
          "z": 0.6189,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": 1.0096,
          "y": 0.0033,
          "z": 1.5143,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -0.0386,
          "y": -0.2521,
          "z": -1.3543,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -1.0005,
          "y": -1.5673,
          "z": 1.2425,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 0.1208,
          "y": -2.3355,
          "z": 0.1147,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -1.5094,
          "y": -1.9623,
          "z": -0.4095,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -1.5264,
          "y": 0.9609,
          "z": 1.0402,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": -1.0441,
          "y": 1.8131,
          "z": -0.4251,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": -2.5258,
          "y": 0.2847,
          "z": -1.7795,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": -3.3723,
          "y": 1.325,
          "z": -0.6222,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": -3.1459,
          "y": -0.3837,
          "z": -0.2527,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": 4.1371,
          "y": -0.7885,
          "z": 0.0467,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "DOUBLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 21,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "pro",
    "nameEn": "Proline",
    "nameZh": "脯胺酸",
    "code3": "Pro",
    "code1": "P",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "O=C(O)[C@@H]1CCCN1",
    "formula": "C5H9NO2",
    "mw": 115.13,
    "pI": 6.48,
    "pK1": 1.99,
    "pK2": 10.96,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-CH2-CH2- (與主鏈N成五圓環)",
    "sideChainGroup": "吡咯烷環 (Pyrrolidine ring, 亞胺酸)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "P 代表 Proline。環狀結構像手銬把側鏈與主鏈鎖緊。",
    "mnemonicFormula": "「脯」胺酸，唯一側鏈與主鏈 $\u0007lpha$-胺基成環的二級胺（亞胺酸 imino acid）。",
    "examNotes": [
      "⭐【唯一側鏈與主鏈相連成環】：側鏈 3 個碳與 $\u0007lpha$-胺基鍵結成五圓吡咯烷環，因此為二級胺（Imino acid）！",
      "⭐【剛性結構，降低多肽鏈柔韌性】：五圓環限制了主鏈 N-C$\u0007lpha$ 鍵（$\\phi$ 角）旋轉，破壞常規 $\u0007lpha$-螺旋，稱為「$\u0007lpha$-Helix Breaker」。",
      "⭐【常見於 $\beta$-轉折 (Beta-turn)】：由於其獨特的固定彎折角度，常出現在 $\beta$-turn 的第 2 或第 3 位，亦是膠原蛋白三股螺旋的關鍵成分（常被羥基化為羥脯胺酸）。",
      "⭐【無主鏈醯胺氫】：成肽鍵後無游離 N-H 提供氫鍵受體/供體。"
    ],
    "functions": "決定多肽鏈特定三度空間折疊、構成膠原蛋白堅韌結構、形成蛋白質轉折與髮夾結構。",
    "tags": [
      "亞胺酸",
      "五圓環側鏈",
      "α-螺旋破壞者",
      "β-轉折關鍵"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-0 atom-1' d='M 264.8,59.4 L 247.7,88.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 247.7,88.9 L 230.7,118.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 254.6,53.6 L 237.6,83.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 237.6,83.1 L 220.5,112.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 227.3,112.6 L 243.6,140.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 243.6,140.8 L 259.8,169.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-3 atom-1' d='M 149.2,112.6 L 224.0,107.0 L 230.8,118.7 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 149.2,112.6 L 103.4,49.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 103.4,49.5 L 29.2,73.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 29.2,73.6 L 29.2,151.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 29.2,151.6 L 61.8,162.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 61.8,162.2 L 94.4,172.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-3' d='M 111.4,164.7 L 130.3,138.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-3' d='M 130.3,138.7 L 149.2,112.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 147.0,109.5 L 149.2,112.6 L 148.3,113.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 105.7,52.7 L 103.4,49.5 L 99.7,50.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 32.9,72.4 L 29.2,73.6 L 29.2,77.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 29.2,147.7 L 29.2,151.6 L 30.8,152.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 258.5 45.1\nQ 258.5 41.0, 260.5 38.7\nQ 262.5 36.5, 266.3 36.5\nQ 270.1 36.5, 272.1 38.7\nQ 274.1 41.0, 274.1 45.1\nQ 274.1 49.2, 272.1 51.6\nQ 270.0 53.9, 266.3 53.9\nQ 262.5 53.9, 260.5 51.6\nQ 258.5 49.2, 258.5 45.1\nM 266.3 52.0\nQ 268.9 52.0, 270.3 50.3\nQ 271.7 48.5, 271.7 45.1\nQ 271.7 41.8, 270.3 40.1\nQ 268.9 38.4, 266.3 38.4\nQ 263.7 38.4, 262.3 40.1\nQ 260.9 41.7, 260.9 45.1\nQ 260.9 48.5, 262.3 50.3\nQ 263.7 52.0, 266.3 52.0\n' fill='#FF0000'/>\n<path class='atom-2' d='M 258.5 180.3\nQ 258.5 176.2, 260.5 173.9\nQ 262.5 171.6, 266.3 171.6\nQ 270.1 171.6, 272.1 173.9\nQ 274.1 176.2, 274.1 180.3\nQ 274.1 184.4, 272.1 186.7\nQ 270.0 189.1, 266.3 189.1\nQ 262.5 189.1, 260.5 186.7\nQ 258.5 184.4, 258.5 180.3\nM 266.3 187.1\nQ 268.9 187.1, 270.3 185.4\nQ 271.7 183.7, 271.7 180.3\nQ 271.7 176.9, 270.3 175.2\nQ 268.9 173.5, 266.3 173.5\nQ 263.7 173.5, 262.3 175.2\nQ 260.9 176.9, 260.9 180.3\nQ 260.9 183.7, 262.3 185.4\nQ 263.7 187.1, 266.3 187.1\n' fill='#FF0000'/>\n<path class='atom-2' d='M 276.7 171.8\nL 279.0 171.8\nL 279.0 179.0\nL 287.7 179.0\nL 287.7 171.8\nL 290.0 171.8\nL 290.0 188.8\nL 287.7 188.8\nL 287.7 180.9\nL 279.0 180.9\nL 279.0 188.8\nL 276.7 188.8\nL 276.7 171.8\n' fill='#FF0000'/>\n<path class='atom-7' d='M 99.6 167.3\nL 105.2 176.3\nQ 105.7 177.1, 106.6 178.8\nQ 107.5 180.4, 107.6 180.5\nL 107.6 167.3\nL 109.8 167.3\nL 109.8 184.3\nL 107.5 184.3\nL 101.5 174.4\nQ 100.8 173.3, 100.1 171.9\nQ 99.4 170.6, 99.1 170.2\nL 99.1 184.3\nL 96.9 184.3\nL 96.9 167.3\nL 99.6 167.3\n' fill='#0000FF'/>\n<path class='atom-7' d='M 96.7 186.0\nL 99.0 186.0\nL 99.0 193.2\nL 107.7 193.2\nL 107.7 186.0\nL 110.0 186.0\nL 110.0 202.9\nL 107.7 202.9\nL 107.7 195.1\nL 99.0 195.1\nL 99.0 202.9\nL 96.7 202.9\nL 96.7 186.0\n' fill='#0000FF'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-3 atom-3 atom-4' d='M 116.8,42.7 L 164.2,107.9 L 148.9,119.0 L 109.6,64.9 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 116.8,42.7 L 109.6,64.9 L 52.5,83.5 L 33.6,69.8 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 33.6,69.8 L 52.5,83.5 L 52.5,143.5 L 33.6,157.2 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 52.5,143.5 L 116.1,164.2 L 110.3,182.1 L 33.6,157.2 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='113.2' cy='53.8' rx='14.7' ry='14.7' class='atom-4'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='43.1' cy='76.6' rx='14.7' ry='14.7' class='atom-5'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='43.1' cy='150.3' rx='14.7' ry='14.7' class='atom-6'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 265.4,63.7 L 249.4,91.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 249.4,91.3 L 233.5,119.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 255.8,58.1 L 239.9,85.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-0 atom-1' d='M 239.9,85.8 L 223.9,113.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 230.3,113.5 L 245.5,139.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 245.5,139.9 L 260.8,166.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-3 atom-1' d='M 156.5,113.5 L 227.2,108.2 L 233.6,119.3 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 156.5,113.5 L 113.2,53.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 113.2,53.8 L 43.1,76.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 43.1,76.6 L 43.1,150.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 43.1,150.3 L 73.7,160.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 73.7,160.3 L 104.3,170.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-3' d='M 121.1,162.2 L 138.8,137.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-3' d='M 138.8,137.8 L 156.5,113.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 154.4,110.5 L 156.5,113.5 L 155.7,114.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 115.4,56.8 L 113.2,53.8 L 109.7,55.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 46.6,75.5 L 43.1,76.6 L 43.1,80.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 43.1,146.7 L 43.1,150.3 L 44.6,150.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 259.3 49.7\nQ 259.3 45.6, 261.4 43.3\nQ 263.4 41.0, 267.1 41.0\nQ 270.9 41.0, 272.9 43.3\nQ 274.9 45.6, 274.9 49.7\nQ 274.9 53.8, 272.9 56.1\nQ 270.9 58.5, 267.1 58.5\nQ 263.4 58.5, 261.4 56.1\nQ 259.3 53.8, 259.3 49.7\nM 267.1 56.6\nQ 269.7 56.6, 271.1 54.8\nQ 272.5 53.1, 272.5 49.7\nQ 272.5 46.3, 271.1 44.7\nQ 269.7 42.9, 267.1 42.9\nQ 264.5 42.9, 263.1 44.6\nQ 261.7 46.3, 261.7 49.7\nQ 261.7 53.1, 263.1 54.8\nQ 264.5 56.6, 267.1 56.6\n' fill='#FF0000'/>\n<path class='atom-2' d='M 259.3 177.4\nQ 259.3 173.3, 261.4 171.0\nQ 263.4 168.7, 267.1 168.7\nQ 270.9 168.7, 272.9 171.0\nQ 274.9 173.3, 274.9 177.4\nQ 274.9 181.5, 272.9 183.9\nQ 270.9 186.2, 267.1 186.2\nQ 263.4 186.2, 261.4 183.9\nQ 259.3 181.5, 259.3 177.4\nM 267.1 184.3\nQ 269.7 184.3, 271.1 182.5\nQ 272.5 180.8, 272.5 177.4\nQ 272.5 174.1, 271.1 172.4\nQ 269.7 170.7, 267.1 170.7\nQ 264.5 170.7, 263.1 172.3\nQ 261.7 174.0, 261.7 177.4\nQ 261.7 180.8, 263.1 182.5\nQ 264.5 184.3, 267.1 184.3\n' fill='#FF0000'/>\n<path class='atom-2' d='M 277.6 168.9\nL 279.9 168.9\nL 279.9 176.2\nL 288.6 176.2\nL 288.6 168.9\nL 290.9 168.9\nL 290.9 185.9\nL 288.6 185.9\nL 288.6 178.1\nL 279.9 178.1\nL 279.9 185.9\nL 277.6 185.9\nL 277.6 168.9\n' fill='#FF0000'/>\n<path class='atom-7' d='M 109.4 164.6\nL 115.0 173.6\nQ 115.6 174.5, 116.4 176.1\nQ 117.3 177.7, 117.4 177.8\nL 117.4 164.6\nL 119.6 164.6\nL 119.6 181.6\nL 117.3 181.6\nL 111.3 171.8\nQ 110.6 170.6, 109.9 169.3\nQ 109.2 168.0, 109.0 167.6\nL 109.0 181.6\nL 106.7 181.6\nL 106.7 164.6\nL 109.4 164.6\n' fill='#0000FF'/>\n<path class='atom-7' d='M 106.5 183.3\nL 108.8 183.3\nL 108.8 190.6\nL 117.5 190.6\nL 117.5 183.3\nL 119.8 183.3\nL 119.8 200.3\nL 117.5 200.3\nL 117.5 192.5\nL 108.8 192.5\nL 108.8 200.3\nL 106.5 200.3\nL 106.5 183.3\n' fill='#0000FF'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "O",
          "x": 2.6035,
          "y": -1.2116,
          "z": 0.1691,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 1.869,
          "y": -0.3748,
          "z": 0.6707,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "O",
          "x": 2.3833,
          "y": 0.5622,
          "z": 1.5005,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 0.3521,
          "y": -0.293,
          "z": 0.5436,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -0.2021,
          "y": -1.0136,
          "z": -0.6809,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": -1.326,
          "y": -0.1201,
          "z": -1.1991,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": -1.458,
          "y": 0.9852,
          "z": -0.1675,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "N",
          "x": -0.1037,
          "y": 1.1008,
          "z": 0.3542,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": 3.3476,
          "y": 0.3965,
          "z": 1.4652,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -0.0858,
          "y": -0.7114,
          "z": 1.4585,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": 0.5473,
          "y": -1.1647,
          "z": -1.4662,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.5907,
          "y": -1.9997,
          "z": -0.4026,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -2.2619,
          "y": -0.6724,
          "z": -1.329,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -1.0438,
          "y": 0.2969,
          "z": -2.1735,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -1.8058,
          "y": 1.9221,
          "z": -0.6115,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -2.1548,
          "y": 0.6956,
          "z": 0.6276,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -0.0703,
          "y": 1.602,
          "z": 1.2409,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "DOUBLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 16,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "met",
    "nameEn": "Methionine",
    "nameZh": "甲硫胺酸 (蛋胺酸)",
    "code3": "Met",
    "code1": "M",
    "category": "非極性脂肪族側鏈",
    "categoryEn": "Nonpolar, aliphatic R groups",
    "categoryKey": "nonpolar",
    "categoryColor": "#10b981",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](CCSC)C(=O)O",
    "formula": "C5H11NO2S",
    "mw": 149.21,
    "pI": 5.74,
    "pK1": 2.28,
    "pK2": 9.21,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-CH2-S-CH3",
    "sideChainGroup": "甲硫基 / 硫醚基 (Thioether group)",
    "chiralCenters": 1,
    "absorption": "無顯著芳香吸收",
    "mnemonicCode": "M 代表 Methionine。含硫元素（Sulfur），但硫被包在碳中間形成「硫醚鍵」。",
    "mnemonicFormula": "Methyl（甲基）+ Thio（硫）= 甲硫胺酸。側鏈末端為 -S-CH3。",
    "examNotes": [
      "⭐【起始密碼子對應胺基酸】：真核生物蛋白質生物合成的第一個胺基酸（起始密碼子 AUG 對應 Met；原核生物為 fMet 甲醯甲硫胺酸）。",
      "⭐【含硫但不形成雙硫鍵】：雖然含 S，但以硫醚鍵（-C-S-C-）形式存在，無活性巰基（-SH），因此不能形成雙硫鍵！非極性疏水。",
      "⭐【活性甲基供體 SAM 前驅物】：與 ATP 反應生成 S-腺苷甲硫胺酸 (S-Adenosylmethionine, SAM)，是體內最重要的甲基轉移供體（用於 DNA 甲基化、磷脂合成等）。"
    ],
    "functions": "轉譯起始、體內甲基化反應供體來源、參與半胱胺酸合成途徑。",
    "tags": [
      "必需胺基酸",
      "起始密碼子 AUG",
      "含硫硫醚鍵",
      "SAM前驅物"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 191.6,127.2 L 192.3,146.2 L 188.7,146.0 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 185.9,164.9 L 193.1,165.3 L 192.3,146.2 L 188.7,146.0 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 191.6,127.2 L 151.5,100.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 151.5,100.9 L 108.6,122.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 108.6,122.5 L 91.5,111.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 91.5,111.3 L 74.4,100.1' style='fill:none;fill-rule:evenodd;stroke:#CCCC00;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 62.5,99.2 L 44.1,108.5' style='fill:none;fill-rule:evenodd;stroke:#CCCC00;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 44.1,108.5 L 25.6,117.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 191.6,127.2 L 234.5,105.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 237.9,107.8 L 239.1,87.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 239.1,87.1 L 240.3,66.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 230.7,107.4 L 231.9,86.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 231.9,86.7 L 233.1,66.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 234.5,105.5 L 250.6,116.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 250.6,116.1 L 266.8,126.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 189.6,125.8 L 191.6,127.2 L 193.7,126.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 153.5,102.2 L 151.5,100.9 L 149.3,101.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 110.7,121.4 L 108.6,122.5 L 107.7,121.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 232.3,106.6 L 234.5,105.5 L 235.3,106.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 185.9 168.3\nL 190.4 175.5\nQ 190.8 176.2, 191.5 177.5\nQ 192.2 178.8, 192.3 178.8\nL 192.3 168.3\nL 194.1 168.3\nL 194.1 181.9\nL 192.2 181.9\nL 187.4 174.0\nQ 186.9 173.1, 186.3 172.0\nQ 185.7 171.0, 185.5 170.6\nL 185.5 181.9\nL 183.8 181.9\nL 183.8 168.3\nL 185.9 168.3\n' fill='#0000FF'/>\n<path class='atom-0' d='M 196.7 168.3\nL 198.5 168.3\nL 198.5 174.1\nL 205.5 174.1\nL 205.5 168.3\nL 207.3 168.3\nL 207.3 181.9\nL 205.5 181.9\nL 205.5 175.6\nL 198.5 175.6\nL 198.5 181.9\nL 196.7 181.9\nL 196.7 168.3\n' fill='#0000FF'/>\n<path class='atom-0' d='M 210.0 181.4\nQ 210.3 180.5, 211.1 180.1\nQ 211.9 179.6, 212.9 179.6\nQ 214.3 179.6, 215.1 180.3\nQ 215.8 181.1, 215.8 182.4\nQ 215.8 183.7, 214.8 184.9\nQ 213.9 186.2, 211.8 187.7\nL 216.0 187.7\nL 216.0 188.7\nL 209.9 188.7\nL 209.9 187.8\nQ 211.6 186.6, 212.6 185.7\nQ 213.6 184.9, 214.1 184.1\nQ 214.6 183.3, 214.6 182.4\nQ 214.6 181.6, 214.1 181.1\nQ 213.7 180.6, 212.9 180.6\nQ 212.2 180.6, 211.7 180.9\nQ 211.3 181.2, 210.9 181.8\nL 210.0 181.4\n' fill='#0000FF'/>\n<path class='atom-4' d='M 64.6 100.8\nQ 64.8 100.9, 65.4 101.2\nQ 66.0 101.4, 66.7 101.6\nQ 67.4 101.8, 68.1 101.8\nQ 69.4 101.8, 70.2 101.2\nQ 70.9 100.5, 70.9 99.4\nQ 70.9 98.7, 70.5 98.2\nQ 70.2 97.8, 69.6 97.5\nQ 69.0 97.3, 68.0 97.0\nQ 66.8 96.6, 66.1 96.3\nQ 65.4 95.9, 64.9 95.2\nQ 64.4 94.5, 64.4 93.2\nQ 64.4 91.5, 65.5 90.5\nQ 66.7 89.4, 69.0 89.4\nQ 70.6 89.4, 72.4 90.2\nL 71.9 91.6\nQ 70.3 91.0, 69.1 91.0\nQ 67.7 91.0, 67.0 91.5\nQ 66.3 92.1, 66.3 93.0\nQ 66.3 93.7, 66.7 94.2\nQ 67.0 94.6, 67.6 94.9\nQ 68.1 95.1, 69.1 95.4\nQ 70.3 95.8, 71.0 96.2\nQ 71.8 96.5, 72.3 97.3\nQ 72.8 98.1, 72.8 99.4\nQ 72.8 101.3, 71.5 102.3\nQ 70.3 103.3, 68.2 103.3\nQ 67.0 103.3, 66.1 103.1\nQ 65.2 102.8, 64.1 102.4\nL 64.6 100.8\n' fill='#CCCC00'/>\n<path class='atom-7' d='M 230.9 57.6\nQ 230.9 54.4, 232.5 52.6\nQ 234.1 50.7, 237.2 50.7\nQ 240.2 50.7, 241.8 52.6\nQ 243.4 54.4, 243.4 57.6\nQ 243.4 60.9, 241.8 62.8\nQ 240.1 64.7, 237.2 64.7\nQ 234.2 64.7, 232.5 62.8\nQ 230.9 61.0, 230.9 57.6\nM 237.2 63.2\nQ 239.2 63.2, 240.3 61.8\nQ 241.5 60.4, 241.5 57.6\nQ 241.5 55.0, 240.3 53.6\nQ 239.2 52.3, 237.2 52.3\nQ 235.1 52.3, 233.9 53.6\nQ 232.8 55.0, 232.8 57.6\nQ 232.8 60.4, 233.9 61.8\nQ 235.1 63.2, 237.2 63.2\n' fill='#FF0000'/>\n<path class='atom-8' d='M 268.4 131.9\nQ 268.4 128.6, 270.0 126.8\nQ 271.6 125.0, 274.6 125.0\nQ 277.6 125.0, 279.2 126.8\nQ 280.8 128.6, 280.8 131.9\nQ 280.8 135.2, 279.2 137.0\nQ 277.6 138.9, 274.6 138.9\nQ 271.6 138.9, 270.0 137.0\nQ 268.4 135.2, 268.4 131.9\nM 274.6 137.4\nQ 276.7 137.4, 277.8 136.0\nQ 278.9 134.6, 278.9 131.9\nQ 278.9 129.2, 277.8 127.9\nQ 276.7 126.5, 274.6 126.5\nQ 272.5 126.5, 271.4 127.8\nQ 270.3 129.2, 270.3 131.9\nQ 270.3 134.6, 271.4 136.0\nQ 272.5 137.4, 274.6 137.4\n' fill='#FF0000'/>\n<path class='atom-8' d='M 283.0 125.1\nL 284.8 125.1\nL 284.8 130.9\nL 291.8 130.9\nL 291.8 125.1\nL 293.6 125.1\nL 293.6 138.7\nL 291.8 138.7\nL 291.8 132.4\nL 284.8 132.4\nL 284.8 138.7\nL 283.0 138.7\nL 283.0 125.1\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 156.8,94.7 L 198.4,121.9 L 191.9,131.9 L 156.0,108.3 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 156.8,94.7 L 156.0,108.3 L 114.6,129.2 L 115.4,115.5 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 76.6,90.2 L 115.4,115.5 L 114.6,129.2 L 75.9,103.8 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 76.6,90.2 L 75.9,103.8 L 37.5,123.2 L 32.2,112.6 Z' style='fill:#10B981;fill-rule:evenodd;fill-opacity:1;stroke:#10B981;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='156.4' cy='101.5' rx='9.3' ry='9.3' class='atom-2'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='115.0' cy='122.4' rx='9.3' ry='9.3' class='atom-3'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='76.2' cy='97.2' rx='9.3' ry='9.5' class='atom-4'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='34.9' cy='117.9' rx='9.3' ry='9.3' class='atom-5'  style='fill:#10B981;fill-rule:evenodd;stroke:#10B981;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 195.1,126.9 L 195.8,145.3 L 192.4,145.1 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 189.6,163.3 L 196.5,163.7 L 195.8,145.3 L 192.4,145.1 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 195.1,126.9 L 156.4,101.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 156.4,101.5 L 115.0,122.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 115.0,122.4 L 82.0,100.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 70.5,99.9 L 34.9,117.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 195.1,126.9 L 236.5,106.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 239.9,108.2 L 241.0,88.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 241.0,88.3 L 242.1,68.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 232.9,107.8 L 234.0,87.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 234.0,87.9 L 235.2,67.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 236.5,106.0 L 252.1,116.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 252.1,116.2 L 267.7,126.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 193.2,125.6 L 195.1,126.9 L 197.2,125.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 158.3,102.8 L 156.4,101.5 L 154.3,102.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 117.1,121.3 L 115.0,122.4 L 113.3,121.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 234.4,107.1 L 236.5,106.0 L 237.3,106.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 189.6 166.6\nL 193.9 173.5\nQ 194.4 174.2, 195.0 175.5\nQ 195.7 176.7, 195.8 176.8\nL 195.8 166.6\nL 197.5 166.6\nL 197.5 179.7\nL 195.7 179.7\nL 191.1 172.1\nQ 190.6 171.2, 190.0 170.2\nQ 189.4 169.2, 189.3 168.9\nL 189.3 179.7\nL 187.6 179.7\nL 187.6 166.6\nL 189.6 166.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 200.0 166.6\nL 201.8 166.6\nL 201.8 172.2\nL 208.5 172.2\nL 208.5 166.6\nL 210.3 166.6\nL 210.3 179.7\nL 208.5 179.7\nL 208.5 173.7\nL 201.8 173.7\nL 201.8 179.7\nL 200.0 179.7\nL 200.0 166.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 212.8 179.3\nQ 213.2 178.4, 213.9 178.0\nQ 214.7 177.5, 215.7 177.5\nQ 217.0 177.5, 217.8 178.2\nQ 218.5 178.9, 218.5 180.2\nQ 218.5 181.5, 217.6 182.7\nQ 216.6 183.9, 214.7 185.3\nL 218.7 185.3\nL 218.7 186.3\nL 212.8 186.3\nL 212.8 185.5\nQ 214.4 184.3, 215.4 183.5\nQ 216.4 182.6, 216.8 181.8\nQ 217.3 181.1, 217.3 180.3\nQ 217.3 179.4, 216.9 179.0\nQ 216.5 178.5, 215.7 178.5\nQ 215.0 178.5, 214.6 178.8\nQ 214.1 179.1, 213.8 179.7\nL 212.8 179.3\n' fill='#0000FF'/>\n<path class='atom-4' d='M 72.5 101.5\nQ 72.7 101.6, 73.3 101.8\nQ 73.9 102.1, 74.6 102.2\nQ 75.3 102.4, 75.9 102.4\nQ 77.2 102.4, 77.9 101.8\nQ 78.6 101.2, 78.6 100.1\nQ 78.6 99.4, 78.2 99.0\nQ 77.9 98.5, 77.3 98.3\nQ 76.8 98.0, 75.8 97.8\nQ 74.7 97.4, 74.0 97.1\nQ 73.3 96.7, 72.8 96.0\nQ 72.3 95.3, 72.3 94.1\nQ 72.3 92.5, 73.4 91.5\nQ 74.5 90.5, 76.8 90.5\nQ 78.3 90.5, 80.0 91.2\nL 79.6 92.6\nQ 78.0 92.0, 76.8 92.0\nQ 75.6 92.0, 74.8 92.5\nQ 74.1 93.0, 74.2 93.9\nQ 74.2 94.6, 74.5 95.0\nQ 74.9 95.5, 75.4 95.7\nQ 75.9 96.0, 76.8 96.2\nQ 78.0 96.6, 78.7 97.0\nQ 79.4 97.3, 79.9 98.1\nQ 80.4 98.8, 80.4 100.1\nQ 80.4 101.9, 79.2 102.9\nQ 78.0 103.9, 76.0 103.9\nQ 74.8 103.9, 73.9 103.6\nQ 73.1 103.4, 72.0 103.0\nL 72.5 101.5\n' fill='#000000'/>\n<path class='atom-7' d='M 233.1 59.8\nQ 233.1 56.6, 234.6 54.9\nQ 236.2 53.1, 239.1 53.1\nQ 242.0 53.1, 243.6 54.9\nQ 245.1 56.6, 245.1 59.8\nQ 245.1 63.0, 243.6 64.8\nQ 242.0 66.6, 239.1 66.6\nQ 236.2 66.6, 234.6 64.8\nQ 233.1 63.0, 233.1 59.8\nM 239.1 65.1\nQ 241.1 65.1, 242.2 63.8\nQ 243.3 62.4, 243.3 59.8\nQ 243.3 57.2, 242.2 55.9\nQ 241.1 54.6, 239.1 54.6\nQ 237.1 54.6, 236.0 55.9\nQ 234.9 57.2, 234.9 59.8\nQ 234.9 62.4, 236.0 63.8\nQ 237.1 65.1, 239.1 65.1\n' fill='#FF0000'/>\n<path class='atom-8' d='M 269.2 131.4\nQ 269.2 128.3, 270.8 126.5\nQ 272.4 124.8, 275.3 124.8\nQ 278.2 124.8, 279.7 126.5\nQ 281.3 128.3, 281.3 131.4\nQ 281.3 134.6, 279.7 136.4\nQ 278.1 138.2, 275.3 138.2\nQ 272.4 138.2, 270.8 136.4\nQ 269.2 134.6, 269.2 131.4\nM 275.3 136.8\nQ 277.3 136.8, 278.3 135.4\nQ 279.4 134.1, 279.4 131.4\nQ 279.4 128.9, 278.3 127.6\nQ 277.3 126.3, 275.3 126.3\nQ 273.3 126.3, 272.2 127.6\nQ 271.1 128.8, 271.1 131.4\nQ 271.1 134.1, 272.2 135.4\nQ 273.3 136.8, 275.3 136.8\n' fill='#FF0000'/>\n<path class='atom-8' d='M 283.3 124.9\nL 285.1 124.9\nL 285.1 130.5\nL 291.8 130.5\nL 291.8 124.9\nL 293.6 124.9\nL 293.6 138.0\nL 291.8 138.0\nL 291.8 132.0\nL 285.1 132.0\nL 285.1 138.0\nL 283.3 138.0\nL 283.3 124.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -1.0576,
          "y": 1.2813,
          "z": -1.5936,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.8546,
          "y": 0.2368,
          "z": -0.5534,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.2485,
          "y": 0.7119,
          "z": 0.402,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 0.7749,
          "y": -0.3483,
          "z": 1.376,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "S",
          "x": 1.4741,
          "y": -1.8433,
          "z": 0.5955,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": 2.901,
          "y": -1.112,
          "z": -0.2449,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": -2.185,
          "y": -0.0265,
          "z": 0.1724,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "O",
          "x": -2.3601,
          "y": -0.2252,
          "z": 1.3624,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "O",
          "x": -3.2426,
          "y": -0.0322,
          "z": -0.6744,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -1.3673,
          "y": 2.142,
          "z": -1.1418,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -1.8582,
          "y": 0.9819,
          "z": -2.1593,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.5692,
          "y": -0.6869,
          "z": -1.0651,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": 1.0933,
          "y": 1.1091,
          "z": -0.1752,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -0.1266,
          "y": 1.5549,
          "z": 0.9986,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 1.5493,
          "y": 0.0947,
          "z": 2.0122,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -0.0195,
          "y": -0.6793,
          "z": 2.0504,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": 3.5053,
          "y": -0.5318,
          "z": 0.4572,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 3.5215,
          "y": -1.9138,
          "z": -0.6543,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 2.5774,
          "y": -0.476,
          "z": -1.0721,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": -4.0048,
          "y": -0.2374,
          "z": -0.0927,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "DOUBLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 19,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "phe",
    "nameEn": "Phenylalanine",
    "nameZh": "苯丙胺酸",
    "code3": "Phe",
    "code1": "F",
    "category": "芳香族側鏈",
    "categoryEn": "Aromatic R groups",
    "categoryKey": "aromatic",
    "categoryColor": "#8b5cf6",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](Cc1ccccc1)C(=O)O",
    "formula": "C9H11NO2",
    "mw": 165.19,
    "pI": 5.48,
    "pK1": 1.83,
    "pK2": 9.13,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-C6H5",
    "sideChainGroup": "苯甲基 (Benzyl group / 苯環)",
    "chiralCenters": 1,
    "absorption": "λmax = 257 nm (消光係數較小)",
    "mnemonicCode": "F 代表 Phenylalanine（諧音 Fenylalanine，因為 P 已給了 Proline）。",
    "mnemonicFormula": "Phenyl（苯環）+ Alanine（丙胺酸）= 苯丙胺酸。側鏈就是丙胺酸甲基接上苯環！",
    "examNotes": [
      "⭐【極強疏水芳香族】：側鏈為大體積非極性苯環，嚴格疏水，多包埋於蛋白質內部形成疏水核心或堆積作用（$\\pi$-$\\pi$ stacking）。",
      "⭐【紫外線吸收峰 257 nm】：紫外吸光強度在芳香族中最弱（Trp > Tyr >> Phe）。",
      "⭐【苯丙酮尿症 (PKU)】：常見遺傳代謝疾病！缺乏苯丙胺酸羥化酶（PAH）無法將 Phe 轉化為 Tyr，導致 Phe 及苯丙酮酸在大腦蓄積引起智力障礙；患者日常食品必須標示「含苯丙胺酸」。"
    ],
    "functions": "合成酪胺酸前驅物、神經遞質前體、蛋白質疏水堆疊結構穩定。",
    "tags": [
      "必需胺基酸",
      "芳香族",
      "苯丙酮尿症 PKU",
      "257nm吸收"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 123.8,113.3 L 126.8,95.0 L 130.2,95.9 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 136.6,78.4 L 129.8,76.6 L 126.8,95.0 L 130.2,95.9 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 123.8,113.3 L 157.3,146.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 157.3,146.4 L 202.8,134.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 202.8,134.0 L 214.7,88.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 210.6,131.8 L 220.5,94.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 214.7,88.4 L 260.1,75.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 260.1,75.9 L 293.6,109.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 258.0,83.8 L 285.7,111.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 293.6,109.0 L 281.7,154.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 281.7,154.6 L 236.3,167.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 275.9,148.9 L 238.3,159.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-1 atom-9' d='M 123.8,113.3 L 78.4,125.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 75.5,122.9 L 70.4,142.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 70.4,142.5 L 65.2,162.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 82.3,124.7 L 77.2,144.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 77.2,144.3 L 72.1,164.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 78.4,125.8 L 65.5,113.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 65.5,113.0 L 52.6,100.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-8 atom-3' d='M 236.3,167.1 L 202.8,134.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 125.5,115.0 L 123.8,113.3 L 121.6,113.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 155.7,144.8 L 157.3,146.4 L 159.6,145.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 214.1,90.7 L 214.7,88.4 L 216.9,87.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 257.8,76.5 L 260.1,75.9 L 261.8,77.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 291.9,107.4 L 293.6,109.0 L 293.0,111.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 282.3,152.3 L 281.7,154.6 L 279.4,155.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 238.5,166.4 L 236.3,167.1 L 234.6,165.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 80.7,125.2 L 78.4,125.8 L 77.8,125.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 132.8 61.1\nL 137.2 68.1\nQ 137.6 68.8, 138.3 70.1\nQ 139.0 71.4, 139.0 71.4\nL 139.0 61.1\nL 140.8 61.1\nL 140.8 74.4\nL 139.0 74.4\nL 134.3 66.7\nQ 133.7 65.8, 133.1 64.8\nQ 132.6 63.7, 132.4 63.4\nL 132.4 74.4\nL 130.7 74.4\nL 130.7 61.1\nL 132.8 61.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 143.3 61.1\nL 145.2 61.1\nL 145.2 66.8\nL 152.0 66.8\nL 152.0 61.1\nL 153.8 61.1\nL 153.8 74.4\nL 152.0 74.4\nL 152.0 68.3\nL 145.2 68.3\nL 145.2 74.4\nL 143.3 74.4\nL 143.3 61.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 156.4 74.0\nQ 156.7 73.1, 157.5 72.7\nQ 158.3 72.2, 159.3 72.2\nQ 160.7 72.2, 161.4 72.9\nQ 162.2 73.6, 162.2 74.9\nQ 162.2 76.2, 161.2 77.4\nQ 160.2 78.7, 158.2 80.1\nL 162.3 80.1\nL 162.3 81.1\nL 156.4 81.1\nL 156.4 80.3\nQ 158.0 79.1, 159.0 78.2\nQ 160.0 77.3, 160.4 76.6\nQ 160.9 75.8, 160.9 75.0\nQ 160.9 74.1, 160.5 73.7\nQ 160.1 73.2, 159.3 73.2\nQ 158.6 73.2, 158.1 73.5\nQ 157.7 73.8, 157.3 74.4\nL 156.4 74.0\n' fill='#0000FF'/>\n<path class='atom-10' d='M 60.4 171.4\nQ 60.4 168.2, 62.0 166.4\nQ 63.5 164.6, 66.5 164.6\nQ 69.5 164.6, 71.0 166.4\nQ 72.6 168.2, 72.6 171.4\nQ 72.6 174.6, 71.0 176.5\nQ 69.4 178.3, 66.5 178.3\nQ 63.6 178.3, 62.0 176.5\nQ 60.4 174.7, 60.4 171.4\nM 66.5 176.8\nQ 68.5 176.8, 69.6 175.5\nQ 70.7 174.1, 70.7 171.4\nQ 70.7 168.8, 69.6 167.5\nQ 68.5 166.1, 66.5 166.1\nQ 64.5 166.1, 63.3 167.4\nQ 62.3 168.8, 62.3 171.4\nQ 62.3 174.1, 63.3 175.5\nQ 64.5 176.8, 66.5 176.8\n' fill='#FF0000'/>\n<path class='atom-11' d='M 25.6 86.1\nL 27.4 86.1\nL 27.4 91.8\nL 34.2 91.8\nL 34.2 86.1\nL 36.0 86.1\nL 36.0 99.4\nL 34.2 99.4\nL 34.2 93.3\nL 27.4 93.3\nL 27.4 99.4\nL 25.6 99.4\nL 25.6 86.1\n' fill='#FF0000'/>\n<path class='atom-11' d='M 38.8 92.7\nQ 38.8 89.5, 40.4 87.7\nQ 41.9 85.9, 44.9 85.9\nQ 47.9 85.9, 49.4 87.7\nQ 51.0 89.5, 51.0 92.7\nQ 51.0 96.0, 49.4 97.8\nQ 47.8 99.6, 44.9 99.6\nQ 42.0 99.6, 40.4 97.8\nQ 38.8 96.0, 38.8 92.7\nM 44.9 98.1\nQ 46.9 98.1, 48.0 96.8\nQ 49.1 95.4, 49.1 92.7\nQ 49.1 90.1, 48.0 88.8\nQ 46.9 87.5, 44.9 87.5\nQ 42.9 87.5, 41.8 88.8\nQ 40.7 90.1, 40.7 92.7\nQ 40.7 95.4, 41.8 96.8\nQ 42.9 98.1, 44.9 98.1\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 124.6,109.4 L 154.6,139.0 L 151.2,152.0 L 116.4,117.7 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 192.0,128.7 L 196.7,133.5 L 195.0,140.0 L 151.2,152.0 L 154.6,139.0 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 203.5,84.7 L 213.0,94.2 L 203.2,131.7 L 196.7,133.5 L 192.0,128.7 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-11 atom-3 atom-8' d='M 203.2,131.7 L 230.8,158.9 L 227.4,172.0 L 195.0,140.0 L 196.7,133.5 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 253.8,70.9 L 250.4,83.9 L 213.0,94.2 L 203.5,84.7 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 253.8,70.9 L 291.0,107.6 L 278.0,111.2 L 250.4,83.9 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 291.0,107.6 L 277.8,158.1 L 268.2,148.7 L 278.0,111.2 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-7 atom-7 atom-8' d='M 268.2,148.7 L 277.8,158.1 L 227.4,172.0 L 230.8,158.9 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='152.9' cy='145.5' rx='9.1' ry='9.1' class='atom-2'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='196.7' cy='133.5' rx='9.1' ry='9.1' class='atom-3'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='208.2' cy='89.4' rx='9.1' ry='9.1' class='atom-4'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='252.1' cy='77.4' rx='9.1' ry='9.1' class='atom-5'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='284.5' cy='109.4' rx='9.1' ry='9.1' class='atom-6'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='273.0' cy='153.4' rx='9.1' ry='9.1' class='atom-7'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='229.1' cy='165.4' rx='9.1' ry='9.1' class='atom-8'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 120.5,113.5 L 123.4,95.8 L 126.7,96.7 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 132.8,79.8 L 126.2,78.1 L 123.4,95.8 L 126.7,96.7 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 120.5,113.5 L 152.9,145.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 152.9,145.5 L 196.7,133.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 196.7,133.5 L 208.2,89.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 204.3,131.4 L 213.9,95.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 208.2,89.4 L 252.1,77.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 252.1,77.4 L 284.5,109.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 250.1,85.0 L 276.9,111.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 284.5,109.4 L 273.0,153.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 273.0,153.4 L 229.1,165.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 267.4,147.9 L 231.1,157.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-1 atom-9' d='M 120.5,113.5 L 76.6,125.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 73.8,122.8 L 68.9,141.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 68.9,141.8 L 63.9,160.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 80.4,124.5 L 75.5,143.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 75.5,143.5 L 70.5,162.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 76.6,125.6 L 64.1,113.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 64.1,113.3 L 51.7,100.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-8 atom-3' d='M 229.1,165.4 L 196.7,133.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 122.1,115.1 L 120.5,113.5 L 118.3,114.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 151.2,143.9 L 152.9,145.5 L 155.1,144.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 207.7,91.6 L 208.2,89.4 L 210.4,88.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 249.9,78.0 L 252.1,77.4 L 253.7,79.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 282.9,107.8 L 284.5,109.4 L 283.9,111.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 273.6,151.2 L 273.0,153.4 L 270.8,154.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 231.3,164.8 L 229.1,165.4 L 227.5,163.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 78.8,125.0 L 76.6,125.6 L 76.0,125.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 129.2 63.1\nL 133.4 69.9\nQ 133.8 70.6, 134.5 71.8\nQ 135.1 73.0, 135.2 73.1\nL 135.2 63.1\nL 136.9 63.1\nL 136.9 76.0\nL 135.1 76.0\nL 130.6 68.5\nQ 130.1 67.6, 129.5 66.6\nQ 128.9 65.6, 128.8 65.3\nL 128.8 76.0\nL 127.1 76.0\nL 127.1 63.1\nL 129.2 63.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 139.3 63.1\nL 141.1 63.1\nL 141.1 68.6\nL 147.7 68.6\nL 147.7 63.1\nL 149.4 63.1\nL 149.4 76.0\nL 147.7 76.0\nL 147.7 70.0\nL 141.1 70.0\nL 141.1 76.0\nL 139.3 76.0\nL 139.3 63.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 152.0 75.5\nQ 152.3 74.7, 153.0 74.3\nQ 153.8 73.8, 154.8 73.8\nQ 156.1 73.8, 156.8 74.5\nQ 157.5 75.2, 157.5 76.4\nQ 157.5 77.7, 156.6 78.9\nQ 155.7 80.0, 153.7 81.4\nL 157.7 81.4\nL 157.7 82.4\nL 151.9 82.4\nL 151.9 81.6\nQ 153.5 80.5, 154.5 79.6\nQ 155.4 78.8, 155.9 78.0\nQ 156.3 77.3, 156.3 76.5\nQ 156.3 75.7, 155.9 75.2\nQ 155.5 74.8, 154.8 74.8\nQ 154.1 74.8, 153.6 75.0\nQ 153.2 75.3, 152.9 75.9\nL 152.0 75.5\n' fill='#0000FF'/>\n<path class='atom-10' d='M 59.2 169.6\nQ 59.2 166.6, 60.7 164.8\nQ 62.2 163.1, 65.1 163.1\nQ 68.0 163.1, 69.5 164.8\nQ 71.0 166.6, 71.0 169.6\nQ 71.0 172.8, 69.5 174.6\nQ 67.9 176.3, 65.1 176.3\nQ 62.3 176.3, 60.7 174.6\nQ 59.2 172.8, 59.2 169.6\nM 65.1 174.9\nQ 67.1 174.9, 68.1 173.6\nQ 69.2 172.2, 69.2 169.6\nQ 69.2 167.1, 68.1 165.8\nQ 67.1 164.6, 65.1 164.6\nQ 63.1 164.6, 62.1 165.8\nQ 61.0 167.1, 61.0 169.6\nQ 61.0 172.2, 62.1 173.6\nQ 63.1 174.9, 65.1 174.9\n' fill='#FF0000'/>\n<path class='atom-11' d='M 25.6 87.2\nL 27.3 87.2\nL 27.3 92.7\nL 33.9 92.7\nL 33.9 87.2\nL 35.7 87.2\nL 35.7 100.1\nL 33.9 100.1\nL 33.9 94.2\nL 27.3 94.2\nL 27.3 100.1\nL 25.6 100.1\nL 25.6 87.2\n' fill='#FF0000'/>\n<path class='atom-11' d='M 38.3 93.6\nQ 38.3 90.6, 39.9 88.8\nQ 41.4 87.1, 44.2 87.1\nQ 47.1 87.1, 48.6 88.8\nQ 50.2 90.6, 50.2 93.6\nQ 50.2 96.8, 48.6 98.6\nQ 47.1 100.3, 44.2 100.3\nQ 41.4 100.3, 39.9 98.6\nQ 38.3 96.8, 38.3 93.6\nM 44.2 98.9\nQ 46.2 98.9, 47.3 97.6\nQ 48.3 96.2, 48.3 93.6\nQ 48.3 91.1, 47.3 89.8\nQ 46.2 88.6, 44.2 88.6\nQ 42.3 88.6, 41.2 89.8\nQ 40.1 91.1, 40.1 93.6\nQ 40.1 96.2, 41.2 97.6\nQ 42.3 98.9, 44.2 98.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -1.8159,
          "y": -1.6167,
          "z": 0.5536,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -1.9976,
          "y": -0.1476,
          "z": 0.4874,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.8154,
          "y": 0.6544,
          "z": 1.0655,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 0.5424,
          "y": 0.3218,
          "z": 0.4865,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 1.3929,
          "y": -0.5802,
          "z": 1.1421,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": 2.6405,
          "y": -0.8985,
          "z": 0.603,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": 3.0519,
          "y": -0.3181,
          "z": -0.5945,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "C",
          "x": 2.2179,
          "y": 0.5835,
          "z": -1.2521,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "C",
          "x": 0.9703,
          "y": 0.9041,
          "z": -0.7142,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 9,
          "sym": "C",
          "x": -2.3062,
          "y": 0.286,
          "z": -0.949,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "O",
          "x": -2.1015,
          "y": -0.3438,
          "z": -1.9753,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "O",
          "x": -2.8557,
          "y": 1.5181,
          "z": -1.0151,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -1.1774,
          "y": -1.8847,
          "z": -0.202,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -1.338,
          "y": -1.8626,
          "z": 1.4176,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -2.8938,
          "y": 0.0775,
          "z": 1.0786,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -0.9915,
          "y": 1.7307,
          "z": 0.9369,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -0.7796,
          "y": 0.4971,
          "z": 2.1521,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 1.092,
          "y": -1.0417,
          "z": 2.0797,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 3.2922,
          "y": -1.5997,
          "z": 1.1178,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": 4.0225,
          "y": -0.5672,
          "z": -1.0152,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": 2.5384,
          "y": 1.0371,
          "z": -2.1865,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": 0.3376,
          "y": 1.613,
          "z": -1.2434,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 22,
          "sym": "H",
          "x": -3.0259,
          "y": 1.6376,
          "z": -1.9736,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "AROMATIC"
        },
        {
          "source": 4,
          "target": 5,
          "type": "AROMATIC"
        },
        {
          "source": 5,
          "target": 6,
          "type": "AROMATIC"
        },
        {
          "source": 6,
          "target": 7,
          "type": "AROMATIC"
        },
        {
          "source": 7,
          "target": 8,
          "type": "AROMATIC"
        },
        {
          "source": 1,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 10,
          "type": "DOUBLE"
        },
        {
          "source": 9,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 3,
          "type": "AROMATIC"
        },
        {
          "source": 0,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 21,
          "type": "SINGLE"
        },
        {
          "source": 11,
          "target": 22,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "tyr",
    "nameEn": "Tyrosine",
    "nameZh": "酪胺酸",
    "code3": "Tyr",
    "code1": "Y",
    "category": "芳香族側鏈",
    "categoryEn": "Aromatic R groups",
    "categoryKey": "aromatic",
    "categoryColor": "#8b5cf6",
    "essential": false,
    "essentialType": "條件必需 / 非必需 (由Phe轉化)",
    "smiles": "N[C@@H](Cc1ccc(O)cc1)C(=O)O",
    "formula": "C9H11NO3",
    "mw": 181.19,
    "pI": 5.66,
    "pK1": 2.2,
    "pK2": 9.11,
    "pKR": 10.07,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-C6H4-OH",
    "sideChainGroup": "酚羥基 (Phenol group)",
    "chiralCenters": 1,
    "absorption": "λmax = 274 nm (鹼性條件下紅移至 295 nm)",
    "mnemonicCode": "Y 代表 Tyrosine（tYrosine 中的第二個發音字母 Y）。",
    "mnemonicFormula": "Phe 苯環對位加一個 -OH 羥基即為 Tyr。是具弱極性的芳香族。",
    "examNotes": [
      "⭐【側鏈酚羥基可解離 (pKR = 10.07)】：酚羥基上的質子在強鹼條件下可解離形成酚氧陰離子，紫外吸收光譜紅移至約 295 nm。",
      "⭐【酪胺酸激酶 (Receptor Tyrosine Kinase, RTK)】：細胞訊號傳遞的核心！胰島素受體與多種生長因子受體藉由磷酸化特定 Tyr 殘基啟動級聯反應。",
      "⭐【重要荷爾蒙與神經遞質前驅物】：可轉化為甲狀腺素（T3/T4）、左旋多巴（L-DOPA）、多巴胺（Dopamine）、正腎上腺素、腎上腺素與黑色素（Melanin）。"
    ],
    "functions": "細胞訊息傳遞受體磷酸化靶標、合成兒茶酚胺神經遞質與甲狀腺荷爾蒙。",
    "tags": [
      "芳香族",
      "酚羥基可解離",
      "酪胺酸激酶 RTK",
      "274nm吸收"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 104.3,115.3 L 107.2,100.6 L 110.0,101.4 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 115.7,87.6 L 110.2,85.9 L 107.2,100.6 L 110.0,101.4 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 104.3,115.3 L 130.3,143.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 130.3,143.1 L 167.3,134.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 167.3,134.4 L 178.4,98.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 178.4,98.0 L 215.5,89.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 182.9,102.8 L 213.6,95.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 215.5,89.4 L 241.5,117.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 241.5,117.2 L 256.9,113.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 256.9,113.6 L 272.3,110.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 241.5,117.2 L 230.4,153.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 235.1,118.7 L 225.9,148.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 230.4,153.6 L 193.3,162.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-1 atom-10' d='M 104.3,115.3 L 67.2,123.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 64.9,121.5 L 60.2,137.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 60.2,137.1 L 55.4,152.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 70.4,123.2 L 65.6,138.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 65.6,138.8 L 60.9,154.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-10 atom-12' d='M 67.2,123.9 L 57.3,113.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-10 atom-12' d='M 57.3,113.3 L 47.4,102.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-9 atom-3' d='M 193.3,162.2 L 167.3,134.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-9 atom-3' d='M 195.3,155.9 L 173.8,133.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 105.6,116.7 L 104.3,115.3 L 102.4,115.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 129.0,141.7 L 130.3,143.1 L 132.1,142.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 177.8,99.9 L 178.4,98.0 L 180.3,97.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 213.6,89.8 L 215.5,89.4 L 216.8,90.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 231.0,151.8 L 230.4,153.6 L 228.6,154.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 195.2,161.8 L 193.3,162.2 L 192.0,160.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 69.0,123.5 L 67.2,123.9 L 66.7,123.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 112.9 73.5\nL 116.5 79.2\nQ 116.8 79.7, 117.4 80.8\nQ 118.0 81.8, 118.0 81.8\nL 118.0 73.5\nL 119.4 73.5\nL 119.4 84.2\nL 117.9 84.2\nL 114.2 78.0\nQ 113.7 77.3, 113.2 76.4\nQ 112.8 75.6, 112.6 75.3\nL 112.6 84.2\nL 111.2 84.2\nL 111.2 73.5\nL 112.9 73.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 121.5 73.5\nL 122.9 73.5\nL 122.9 78.1\nL 128.4 78.1\nL 128.4 73.5\nL 129.9 73.5\nL 129.9 84.2\nL 128.4 84.2\nL 128.4 79.3\nL 122.9 79.3\nL 122.9 84.2\nL 121.5 84.2\nL 121.5 73.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 132.0 83.9\nQ 132.3 83.2, 132.9 82.8\nQ 133.5 82.4, 134.4 82.4\nQ 135.5 82.4, 136.1 83.0\nQ 136.7 83.6, 136.7 84.6\nQ 136.7 85.7, 135.9 86.7\nQ 135.1 87.7, 133.5 88.8\nL 136.8 88.8\nL 136.8 89.6\nL 132.0 89.6\nL 132.0 89.0\nQ 133.3 88.0, 134.1 87.3\nQ 134.9 86.6, 135.3 86.0\nQ 135.7 85.3, 135.7 84.7\nQ 135.7 84.0, 135.3 83.6\nQ 135.0 83.2, 134.4 83.2\nQ 133.8 83.2, 133.4 83.5\nQ 133.1 83.7, 132.8 84.2\nL 132.0 83.9\n' fill='#0000FF'/>\n<path class='atom-7' d='M 273.6 108.6\nQ 273.6 106.0, 274.9 104.6\nQ 276.2 103.1, 278.5 103.1\nQ 280.9 103.1, 282.2 104.6\nQ 283.5 106.0, 283.5 108.6\nQ 283.5 111.2, 282.2 112.7\nQ 280.9 114.2, 278.5 114.2\nQ 276.2 114.2, 274.9 112.7\nQ 273.6 111.2, 273.6 108.6\nM 278.5 113.0\nQ 280.2 113.0, 281.1 111.9\nQ 282.0 110.8, 282.0 108.6\nQ 282.0 106.5, 281.1 105.4\nQ 280.2 104.3, 278.5 104.3\nQ 276.9 104.3, 276.0 105.4\nQ 275.1 106.5, 275.1 108.6\nQ 275.1 110.8, 276.0 111.9\nQ 276.9 113.0, 278.5 113.0\n' fill='#FF0000'/>\n<path class='atom-7' d='M 285.2 103.2\nL 286.6 103.2\nL 286.6 107.8\nL 292.1 107.8\nL 292.1 103.2\nL 293.6 103.2\nL 293.6 114.0\nL 292.1 114.0\nL 292.1 109.0\nL 286.6 109.0\nL 286.6 114.0\nL 285.2 114.0\nL 285.2 103.2\n' fill='#FF0000'/>\n<path class='atom-11' d='M 51.2 160.3\nQ 51.2 157.8, 52.5 156.3\nQ 53.7 154.9, 56.1 154.9\nQ 58.5 154.9, 59.8 156.3\nQ 61.1 157.8, 61.1 160.3\nQ 61.1 163.0, 59.8 164.5\nQ 58.5 165.9, 56.1 165.9\nQ 53.8 165.9, 52.5 164.5\nQ 51.2 163.0, 51.2 160.3\nM 56.1 164.7\nQ 57.8 164.7, 58.7 163.6\nQ 59.6 162.5, 59.6 160.3\nQ 59.6 158.2, 58.7 157.2\nQ 57.8 156.1, 56.1 156.1\nQ 54.5 156.1, 53.6 157.1\nQ 52.7 158.2, 52.7 160.3\nQ 52.7 162.5, 53.6 163.6\nQ 54.5 164.7, 56.1 164.7\n' fill='#FF0000'/>\n<path class='atom-12' d='M 25.6 90.8\nL 27.1 90.8\nL 27.1 95.4\nL 32.6 95.4\nL 32.6 90.8\nL 34.0 90.8\nL 34.0 101.6\nL 32.6 101.6\nL 32.6 96.6\nL 27.1 96.6\nL 27.1 101.6\nL 25.6 101.6\nL 25.6 90.8\n' fill='#FF0000'/>\n<path class='atom-12' d='M 36.2 96.1\nQ 36.2 93.5, 37.5 92.1\nQ 38.8 90.7, 41.2 90.7\nQ 43.6 90.7, 44.9 92.1\nQ 46.1 93.5, 46.1 96.1\nQ 46.1 98.8, 44.8 100.2\nQ 43.6 101.7, 41.2 101.7\nQ 38.8 101.7, 37.5 100.2\nQ 36.2 98.8, 36.2 96.1\nM 41.2 100.5\nQ 42.8 100.5, 43.7 99.4\nQ 44.6 98.3, 44.6 96.1\nQ 44.6 94.0, 43.7 93.0\nQ 42.8 91.9, 41.2 91.9\nQ 39.5 91.9, 38.6 92.9\nQ 37.8 94.0, 37.8 96.1\nQ 37.8 98.3, 38.6 99.4\nQ 39.5 100.5, 41.2 100.5\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 106.6,110.1 L 130.3,135.5 L 127.1,146.1 L 99.6,116.7 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 161.4,128.2 L 165.2,132.3 L 163.6,137.6 L 127.1,146.1 L 130.3,135.5 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 172.3,92.4 L 179.9,100.5 L 170.6,131.0 L 165.2,132.3 L 161.4,128.2 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-12 atom-3 atom-9' d='M 170.6,131.0 L 192.4,154.4 L 189.2,165.0 L 163.6,137.6 L 165.2,132.3 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 214.2,82.6 L 211.0,93.2 L 179.9,100.5 L 172.3,92.4 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 214.2,82.6 L 239.8,110.0 L 238.2,115.3 L 232.8,116.6 L 211.0,93.2 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 273.6,102.1 L 275.8,111.5 L 242.0,119.4 L 238.2,115.3 L 239.8,110.0 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-7 atom-6 atom-8' d='M 238.2,115.3 L 242.0,119.4 L 231.1,155.2 L 223.5,147.1 L 232.8,116.6 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-8 atom-8 atom-9' d='M 223.5,147.1 L 231.1,155.2 L 189.2,165.0 L 192.4,154.4 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='128.7' cy='140.8' rx='7.5' ry='7.5' class='atom-2'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='165.2' cy='132.3' rx='7.5' ry='7.5' class='atom-3'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='176.1' cy='96.4' rx='7.5' ry='7.5' class='atom-4'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='212.6' cy='87.9' rx='7.5' ry='7.5' class='atom-5'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='238.2' cy='115.3' rx='7.5' ry='7.5' class='atom-6'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='279.7' cy='106.9' rx='13.9' ry='7.7' class='atom-7'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='227.3' cy='151.2' rx='7.5' ry='7.5' class='atom-8'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='190.8' cy='159.7' rx='7.5' ry='7.5' class='atom-9'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 103.1,113.4 L 106.0,99.0 L 108.7,99.8 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 114.3,86.2 L 108.9,84.5 L 106.0,99.0 L 108.7,99.8 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 103.1,113.4 L 128.7,140.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 128.7,140.8 L 165.2,132.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 165.2,132.3 L 176.1,96.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 176.1,96.4 L 212.6,87.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 180.5,101.2 L 210.7,94.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 212.6,87.9 L 238.2,115.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 238.2,115.3 L 268.6,108.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 238.2,115.3 L 227.3,151.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 231.9,116.8 L 222.9,146.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 227.3,151.2 L 190.8,159.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-1 atom-10' d='M 103.1,113.4 L 66.6,121.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 64.3,119.5 L 59.7,134.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 59.7,134.9 L 55.0,150.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 69.7,121.2 L 65.0,136.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 65.0,136.6 L 60.4,152.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-10 atom-12' d='M 66.6,121.9 L 56.8,111.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-10 atom-12' d='M 56.8,111.5 L 47.1,101.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-9 atom-3' d='M 190.8,159.7 L 165.2,132.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-9 atom-3' d='M 192.7,153.4 L 171.5,130.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 104.3,114.8 L 103.1,113.4 L 101.2,113.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 127.4,139.4 L 128.7,140.8 L 130.5,140.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 175.5,98.2 L 176.1,96.4 L 177.9,96.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 210.8,88.4 L 212.6,87.9 L 213.9,89.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 227.8,149.4 L 227.3,151.2 L 225.5,151.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 192.6,159.2 L 190.8,159.7 L 189.5,158.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 68.4,121.5 L 66.6,121.9 L 66.1,121.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 111.6 72.2\nL 115.1 77.9\nQ 115.4 78.4, 116.0 79.4\nQ 116.5 80.4, 116.6 80.5\nL 116.6 72.2\nL 118.0 72.2\nL 118.0 82.9\nL 116.5 82.9\nL 112.8 76.7\nQ 112.4 76.0, 111.9 75.2\nQ 111.5 74.3, 111.3 74.1\nL 111.3 82.9\nL 109.9 82.9\nL 109.9 72.2\nL 111.6 72.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 120.0 72.2\nL 121.5 72.2\nL 121.5 76.8\nL 126.9 76.8\nL 126.9 72.2\nL 128.3 72.2\nL 128.3 82.9\nL 126.9 82.9\nL 126.9 78.0\nL 121.5 78.0\nL 121.5 82.9\nL 120.0 82.9\nL 120.0 72.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 130.4 82.5\nQ 130.7 81.8, 131.3 81.5\nQ 131.9 81.1, 132.7 81.1\nQ 133.8 81.1, 134.4 81.7\nQ 135.0 82.2, 135.0 83.2\nQ 135.0 84.3, 134.2 85.3\nQ 133.4 86.2, 131.9 87.4\nL 135.1 87.4\nL 135.1 88.2\nL 130.4 88.2\nL 130.4 87.5\nQ 131.7 86.6, 132.5 85.9\nQ 133.2 85.2, 133.6 84.6\nQ 134.0 83.9, 134.0 83.3\nQ 134.0 82.6, 133.7 82.3\nQ 133.3 81.9, 132.7 81.9\nQ 132.2 81.9, 131.8 82.1\nQ 131.4 82.3, 131.2 82.8\nL 130.4 82.5\n' fill='#0000FF'/>\n<path class='atom-7' d='M 269.8 106.8\nQ 269.8 104.3, 271.1 102.9\nQ 272.3 101.4, 274.7 101.4\nQ 277.0 101.4, 278.3 102.9\nQ 279.6 104.3, 279.6 106.8\nQ 279.6 109.4, 278.3 110.9\nQ 277.0 112.3, 274.7 112.3\nQ 272.4 112.3, 271.1 110.9\nQ 269.8 109.4, 269.8 106.8\nM 274.7 111.1\nQ 276.3 111.1, 277.2 110.1\nQ 278.1 109.0, 278.1 106.8\nQ 278.1 104.8, 277.2 103.7\nQ 276.3 102.6, 274.7 102.6\nQ 273.1 102.6, 272.2 103.7\nQ 271.3 104.7, 271.3 106.8\nQ 271.3 109.0, 272.2 110.1\nQ 273.1 111.1, 274.7 111.1\n' fill='#000000'/>\n<path class='atom-7' d='M 281.2 101.6\nL 282.7 101.6\nL 282.7 106.1\nL 288.1 106.1\nL 288.1 101.6\nL 289.5 101.6\nL 289.5 112.2\nL 288.1 112.2\nL 288.1 107.3\nL 282.7 107.3\nL 282.7 112.2\nL 281.2 112.2\nL 281.2 101.6\n' fill='#000000'/>\n<path class='atom-11' d='M 50.8 157.8\nQ 50.8 155.2, 52.0 153.8\nQ 53.3 152.4, 55.7 152.4\nQ 58.0 152.4, 59.3 153.8\nQ 60.5 155.2, 60.5 157.8\nQ 60.5 160.4, 59.3 161.8\nQ 58.0 163.3, 55.7 163.3\nQ 53.3 163.3, 52.0 161.8\nQ 50.8 160.4, 50.8 157.8\nM 55.7 162.1\nQ 57.3 162.1, 58.2 161.0\nQ 59.0 159.9, 59.0 157.8\nQ 59.0 155.7, 58.2 154.7\nQ 57.3 153.6, 55.7 153.6\nQ 54.0 153.6, 53.2 154.6\nQ 52.3 155.7, 52.3 157.8\nQ 52.3 159.9, 53.2 161.0\nQ 54.0 162.1, 55.7 162.1\n' fill='#FF0000'/>\n<path class='atom-12' d='M 25.6 89.3\nL 27.0 89.3\nL 27.0 93.8\nL 32.5 93.8\nL 32.5 89.3\nL 33.9 89.3\nL 33.9 99.9\nL 32.5 99.9\nL 32.5 95.0\nL 27.0 95.0\nL 27.0 99.9\nL 25.6 99.9\nL 25.6 89.3\n' fill='#FF0000'/>\n<path class='atom-12' d='M 36.1 94.6\nQ 36.1 92.0, 37.3 90.6\nQ 38.6 89.2, 41.0 89.2\nQ 43.3 89.2, 44.6 90.6\nQ 45.8 92.0, 45.8 94.6\nQ 45.8 97.1, 44.6 98.6\nQ 43.3 100.1, 41.0 100.1\nQ 38.6 100.1, 37.3 98.6\nQ 36.1 97.2, 36.1 94.6\nM 41.0 98.9\nQ 42.6 98.9, 43.4 97.8\nQ 44.3 96.7, 44.3 94.6\nQ 44.3 92.5, 43.4 91.4\nQ 42.6 90.4, 41.0 90.4\nQ 39.3 90.4, 38.5 91.4\nQ 37.6 92.5, 37.6 94.6\nQ 37.6 96.7, 38.5 97.8\nQ 39.3 98.9, 41.0 98.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 1.5216,
          "y": 0.8737,
          "z": 1.9341,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 1.7358,
          "y": -0.0,
          "z": 0.7481,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 1.009,
          "y": 0.5438,
          "z": -0.4935,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": -0.4585,
          "y": 0.1818,
          "z": -0.5293,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -1.3935,
          "y": 0.9142,
          "z": 0.2158,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": -2.7475,
          "y": 0.5727,
          "z": 0.1907,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": -3.1663,
          "y": -0.506,
          "z": -0.5806,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "O",
          "x": -4.4782,
          "y": -0.8747,
          "z": -0.6335,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "C",
          "x": -2.2547,
          "y": -1.2466,
          "z": -1.3224,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 9,
          "sym": "C",
          "x": -0.9014,
          "y": -0.9059,
          "z": -1.2958,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 10,
          "sym": "C",
          "x": 3.236,
          "y": -0.0987,
          "z": 0.4554,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "O",
          "x": 4.1162,
          "y": 0.5952,
          "z": 0.9428,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "O",
          "x": 3.5452,
          "y": -1.0764,
          "z": -0.4189,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 2.0092,
          "y": 1.7573,
          "z": 1.7655,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 2.0213,
          "y": 0.4611,
          "z": 2.7242,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 15,
          "sym": "H",
          "x": 1.3855,
          "y": -1.0058,
          "z": 1.0091,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 16,
          "sym": "H",
          "x": 1.1137,
          "y": 1.6358,
          "z": -0.558,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 1.4807,
          "y": 0.1688,
          "z": -1.4116,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": -1.0663,
          "y": 1.7512,
          "z": 0.8296,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": -3.4505,
          "y": 1.1536,
          "z": 0.7785,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": -4.9868,
          "y": -0.2766,
          "z": -0.0621,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": -2.5958,
          "y": -2.0882,
          "z": -1.9181,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 22,
          "sym": "H",
          "x": -0.1972,
          "y": -1.4959,
          "z": -1.8778,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 23,
          "sym": "H",
          "x": 4.5223,
          "y": -1.0347,
          "z": -0.4922,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "AROMATIC"
        },
        {
          "source": 4,
          "target": 5,
          "type": "AROMATIC"
        },
        {
          "source": 5,
          "target": 6,
          "type": "AROMATIC"
        },
        {
          "source": 6,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "AROMATIC"
        },
        {
          "source": 8,
          "target": 9,
          "type": "AROMATIC"
        },
        {
          "source": 1,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 10,
          "target": 11,
          "type": "DOUBLE"
        },
        {
          "source": 10,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 3,
          "type": "AROMATIC"
        },
        {
          "source": 0,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 21,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 22,
          "type": "SINGLE"
        },
        {
          "source": 12,
          "target": 23,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "trp",
    "nameEn": "Tryptophan",
    "nameZh": "色胺酸",
    "code3": "Trp",
    "code1": "W",
    "category": "芳香族側鏈",
    "categoryEn": "Aromatic R groups",
    "categoryKey": "aromatic",
    "categoryColor": "#8b5cf6",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](Cc1c[nH]c2ccccc12)C(=O)O",
    "formula": "C11H12N2O2",
    "mw": 204.23,
    "pI": 5.89,
    "pK1": 2.38,
    "pK2": 9.39,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-吲哚雙環 (Indole ring)",
    "sideChainGroup": "吲哚環 (Indole: 吡咯環稠合苯環)",
    "chiralCenters": 1,
    "absorption": "λmax = 280 nm (消光係數最大：ε ≈ 5500 M⁻¹cm⁻¹)",
    "mnemonicCode": "W 代表 Tryptophan（側鏈是龐大的雙環，形狀就如同雙 V 組成的「W」；亦可諧音 tWiptophan）。",
    "mnemonicFormula": "20種中「分子量最大」的巨無霸！側鏈含吲哚雙環系統。",
    "examNotes": [
      "⭐【20種中分子量最大】：分子量 204.23 g/mol，體積最大，富含共軛 $\\pi$ 電子。",
      "⭐【蛋白質 280 nm 紫外線定量的主因】：Trp 在 280 nm 具有最強吸光度（消光係數遠大於 Tyr，Phe 在 280 nm 幾乎不吸收），分光光度計測定蛋白質濃度（A280法）主要依賴 Trp 與 Tyr 的吸光！",
      "⭐【天然螢光發色團】：蛋白質的內源固有螢光主要來自 Trp 殘基，可用於探測蛋白質折疊狀態。",
      "⭐【神經與睡眠關鍵】：血清素（5-HT，調節情緒）與褪黑激素（Melatonin，睡眠調節）的唯一生物合成前驅物，亦可合成維生素 B3（菸鹼酸）。"
    ],
    "functions": "合成血清素與褪黑激素、合成菸鹼酸 (NAD+)、蛋白質 280nm 紫外檢測主要貢獻者。",
    "tags": [
      "必需胺基酸",
      "分子量最大",
      "芳香族吲哚環",
      "280nm吸光主力",
      "合成褪黑激素"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 110.6,128.1 L 109.8,128.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 110.8,132.0 L 109.3,132.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 111.0,136.0 L 108.8,135.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 111.2,139.9 L 108.3,139.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 111.5,143.8 L 107.7,143.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 111.7,147.8 L 107.2,147.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 111.9,151.7 L 106.7,151.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 112.1,155.6 L 106.2,155.4' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 110.3,124.2 L 145.3,105.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 145.3,105.7 L 178.9,126.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 178.9,126.7 L 181.5,166.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 185.1,130.6 L 187.2,161.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 181.5,166.2 L 197.9,170.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 197.9,170.4 L 214.3,174.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 224.2,169.0 L 232.6,155.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 232.6,155.7 L 241.0,142.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 241.0,142.4 L 280.0,135.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 243.3,136.0 L 275.6,130.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 280.0,135.6 L 293.6,98.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 293.6,98.5 L 268.2,68.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 286.8,99.6 L 265.9,74.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 268.2,68.1 L 229.2,74.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 229.2,74.8 L 215.6,112.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 233.6,80.1 L 222.4,110.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-1 atom-12' d='M 110.3,124.2 L 76.8,103.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 79.7,104.9 L 80.4,87.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 80.4,87.9 L 81.0,70.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 73.8,104.7 L 74.4,87.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 74.4,87.7 L 75.1,70.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-13 atom-12 atom-14' d='M 76.8,103.1 L 62.5,110.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-13 atom-12 atom-14' d='M 62.5,110.7 L 48.3,118.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-14 atom-11 atom-3' d='M 215.6,112.0 L 178.9,126.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-15 atom-11 atom-6' d='M 215.6,112.0 L 241.0,142.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 112.1,123.2 L 110.3,124.2 L 108.7,123.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 143.6,106.6 L 145.3,105.7 L 147.0,106.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 181.4,164.3 L 181.5,166.2 L 182.3,166.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 278.0,136.0 L 280.0,135.6 L 280.6,133.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 292.9,100.3 L 293.6,98.5 L 292.3,96.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 269.5,69.6 L 268.2,68.1 L 266.3,68.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 231.2,74.5 L 229.2,74.8 L 228.5,76.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 78.5,104.2 L 76.8,103.1 L 76.1,103.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 106.4 158.1\nL 110.1 164.1\nQ 110.4 164.7, 111.0 165.7\nQ 111.6 166.8, 111.6 166.8\nL 111.6 158.1\nL 113.1 158.1\nL 113.1 169.3\nL 111.6 169.3\nL 107.6 162.8\nQ 107.2 162.1, 106.7 161.2\nQ 106.2 160.3, 106.1 160.1\nL 106.1 169.3\nL 104.6 169.3\nL 104.6 158.1\nL 106.4 158.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 115.2 158.1\nL 116.8 158.1\nL 116.8 162.9\nL 122.5 162.9\nL 122.5 158.1\nL 124.0 158.1\nL 124.0 169.3\nL 122.5 169.3\nL 122.5 164.2\nL 116.8 164.2\nL 116.8 169.3\nL 115.2 169.3\nL 115.2 158.1\n' fill='#0000FF'/>\n<path class='atom-0' d='M 126.2 168.9\nQ 126.5 168.2, 127.1 167.9\nQ 127.8 167.5, 128.7 167.5\nQ 129.8 167.5, 130.4 168.1\nQ 131.1 168.7, 131.1 169.7\nQ 131.1 170.8, 130.2 171.9\nQ 129.4 172.9, 127.8 174.1\nL 131.2 174.1\nL 131.2 174.9\nL 126.2 174.9\nL 126.2 174.2\nQ 127.6 173.3, 128.4 172.5\nQ 129.2 171.8, 129.6 171.1\nQ 130.0 170.5, 130.0 169.8\nQ 130.0 169.1, 129.7 168.7\nQ 129.3 168.3, 128.7 168.3\nQ 128.1 168.3, 127.7 168.5\nQ 127.3 168.8, 127.0 169.3\nL 126.2 168.9\n' fill='#0000FF'/>\n<path class='atom-5' d='M 217.4 170.3\nL 221.1 176.2\nQ 221.5 176.8, 222.0 177.9\nQ 222.6 179.0, 222.7 179.0\nL 222.7 170.3\nL 224.2 170.3\nL 224.2 181.5\nL 222.6 181.5\nL 218.7 175.0\nQ 218.2 174.3, 217.7 173.4\nQ 217.2 172.5, 217.1 172.3\nL 217.1 181.5\nL 215.7 181.5\nL 215.7 170.3\nL 217.4 170.3\n' fill='#0000FF'/>\n<path class='atom-5' d='M 226.3 170.3\nL 227.9 170.3\nL 227.9 175.1\nL 233.6 175.1\nL 233.6 170.3\nL 235.1 170.3\nL 235.1 181.5\nL 233.6 181.5\nL 233.6 176.3\nL 227.9 176.3\nL 227.9 181.5\nL 226.3 181.5\nL 226.3 170.3\n' fill='#0000FF'/>\n<path class='atom-13' d='M 73.2 63.6\nQ 73.2 60.9, 74.5 59.4\nQ 75.8 57.9, 78.3 57.9\nQ 80.8 57.9, 82.1 59.4\nQ 83.4 60.9, 83.4 63.6\nQ 83.4 66.3, 82.1 67.9\nQ 80.8 69.4, 78.3 69.4\nQ 75.8 69.4, 74.5 67.9\nQ 73.2 66.3, 73.2 63.6\nM 78.3 68.1\nQ 80.0 68.1, 80.9 67.0\nQ 81.9 65.8, 81.9 63.6\nQ 81.9 61.4, 80.9 60.3\nQ 80.0 59.2, 78.3 59.2\nQ 76.6 59.2, 75.7 60.3\nQ 74.7 61.4, 74.7 63.6\nQ 74.7 65.8, 75.7 67.0\nQ 76.6 68.1, 78.3 68.1\n' fill='#FF0000'/>\n<path class='atom-14' d='M 25.6 116.1\nL 27.1 116.1\nL 27.1 120.8\nL 32.9 120.8\nL 32.9 116.1\nL 34.4 116.1\nL 34.4 127.3\nL 32.9 127.3\nL 32.9 122.1\nL 27.1 122.1\nL 27.1 127.3\nL 25.6 127.3\nL 25.6 116.1\n' fill='#FF0000'/>\n<path class='atom-14' d='M 36.7 121.6\nQ 36.7 118.9, 38.0 117.4\nQ 39.3 115.9, 41.8 115.9\nQ 44.3 115.9, 45.6 117.4\nQ 47.0 118.9, 47.0 121.6\nQ 47.0 124.4, 45.6 125.9\nQ 44.3 127.5, 41.8 127.5\nQ 39.3 127.5, 38.0 125.9\nQ 36.7 124.4, 36.7 121.6\nM 41.8 126.2\nQ 43.5 126.2, 44.4 125.0\nQ 45.4 123.9, 45.4 121.6\nQ 45.4 119.4, 44.4 118.3\nQ 43.5 117.2, 41.8 117.2\nQ 40.1 117.2, 39.2 118.3\nQ 38.3 119.4, 38.3 121.6\nQ 38.3 123.9, 39.2 125.0\nQ 40.1 126.2, 41.8 126.2\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 142.1,99.3 L 141.7,110.6 L 110.2,127.3 L 105.6,118.6 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 142.1,99.3 L 175.0,119.9 L 174.5,125.4 L 169.7,128.2 L 141.7,110.6 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 174.5,125.4 L 179.6,128.6 L 181.7,159.9 L 172.4,167.7 L 169.7,128.2 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-14 atom-3 atom-11' d='M 206.3,107.3 L 210.1,111.1 L 208.7,117.0 L 179.6,128.6 L 174.5,125.4 L 175.0,119.9 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 181.7,159.9 L 212.1,167.5 L 216.6,178.8 L 172.4,167.7 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 234.8,140.6 L 237.8,145.1 L 216.6,178.8 L 212.1,167.5 L 228.7,141.0 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 269.0,129.7 L 276.3,138.4 L 237.8,145.1 L 234.8,140.6 L 236.7,135.3 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-15 atom-6 atom-11' d='M 215.7,110.1 L 236.7,135.3 L 234.8,140.6 L 228.7,141.0 L 208.7,117.0 L 210.1,111.1 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-7 atom-7 atom-8' d='M 291.5,97.0 L 276.3,138.4 L 269.0,129.7 L 280.3,98.9 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-8 atom-8 atom-9' d='M 263.2,63.1 L 291.5,97.0 L 280.3,98.9 L 259.3,73.8 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-9 atom-9 atom-10' d='M 263.2,63.1 L 259.3,73.8 L 227.0,79.4 L 219.7,70.6 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-10 atom-10 atom-11' d='M 219.7,70.6 L 227.0,79.4 L 215.7,110.1 L 210.1,111.1 L 206.3,107.3 Z' style='fill:#8B5CF6;fill-rule:evenodd;fill-opacity:1;stroke:#8B5CF6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='141.9' cy='105.0' rx='7.7' ry='7.7' class='atom-2'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='174.5' cy='125.4' rx='7.7' ry='7.7' class='atom-3'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='177.0' cy='163.8' rx='7.7' ry='7.7' class='atom-4'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='219.6' cy='173.2' rx='13.4' ry='7.7' class='atom-5'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='234.8' cy='140.6' rx='7.7' ry='7.7' class='atom-6'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='272.7' cy='134.0' rx='7.7' ry='7.7' class='atom-7'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='285.9' cy='97.9' rx='7.7' ry='7.7' class='atom-8'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='261.3' cy='68.4' rx='7.7' ry='7.7' class='atom-9'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='223.4' cy='75.0' rx='7.7' ry='7.7' class='atom-10'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='210.1' cy='111.1' rx='7.7' ry='7.7' class='atom-11'  style='fill:#8B5CF6;fill-rule:evenodd;stroke:#8B5CF6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 108.1,126.7 L 107.4,126.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 108.3,130.6 L 106.9,130.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 108.6,134.4 L 106.4,134.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 108.8,138.2 L 105.9,138.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 109.0,142.0 L 105.4,141.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 109.2,145.8 L 104.9,145.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 109.4,149.6 L 104.4,149.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 109.6,153.5 L 103.9,153.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 107.9,122.9 L 141.9,105.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 141.9,105.0 L 174.5,125.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 174.5,125.4 L 177.0,163.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 180.5,129.2 L 182.5,159.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 177.0,163.8 L 208.9,171.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 218.5,166.5 L 234.8,140.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 234.8,140.6 L 272.7,134.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 237.1,134.4 L 268.4,128.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 272.7,134.0 L 285.9,97.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 285.9,97.9 L 261.3,68.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 279.3,99.1 L 259.0,74.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 261.3,68.4 L 223.4,75.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 223.4,75.0 L 210.1,111.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-10 atom-11' d='M 227.7,80.1 L 216.7,110.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-11 atom-1 atom-12' d='M 107.9,122.9 L 75.3,102.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 78.2,104.2 L 78.8,87.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 78.8,87.7 L 79.4,71.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 72.4,104.0 L 73.0,87.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-12 atom-12 atom-13' d='M 73.0,87.4 L 73.6,70.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-13 atom-12 atom-14' d='M 75.3,102.5 L 61.5,109.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-13 atom-12 atom-14' d='M 61.5,109.8 L 47.6,117.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-14 atom-11 atom-3' d='M 210.1,111.1 L 174.5,125.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-15 atom-11 atom-6' d='M 210.1,111.1 L 234.8,140.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 109.6,122.0 L 107.9,122.9 L 106.3,121.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 140.2,105.9 L 141.9,105.0 L 143.5,106.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 176.9,161.9 L 177.0,163.8 L 178.6,164.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 270.8,134.4 L 272.7,134.0 L 273.3,132.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 285.2,99.7 L 285.9,97.9 L 284.7,96.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 262.5,69.9 L 261.3,68.4 L 259.4,68.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 225.3,74.7 L 223.4,75.0 L 222.7,76.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 77.0,103.5 L 75.3,102.5 L 74.7,102.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 104.1 155.9\nL 107.6 161.7\nQ 108.0 162.2, 108.5 163.3\nQ 109.1 164.3, 109.1 164.4\nL 109.1 155.9\nL 110.6 155.9\nL 110.6 166.8\nL 109.1 166.8\nL 105.3 160.5\nQ 104.8 159.7, 104.4 158.9\nQ 103.9 158.1, 103.8 157.8\nL 103.8 166.8\nL 102.3 166.8\nL 102.3 155.9\nL 104.1 155.9\n' fill='#0000FF'/>\n<path class='atom-0' d='M 112.7 155.9\nL 114.2 155.9\nL 114.2 160.5\nL 119.7 160.5\nL 119.7 155.9\nL 121.2 155.9\nL 121.2 166.8\nL 119.7 166.8\nL 119.7 161.8\nL 114.2 161.8\nL 114.2 166.8\nL 112.7 166.8\nL 112.7 155.9\n' fill='#0000FF'/>\n<path class='atom-0' d='M 123.3 166.4\nQ 123.6 165.7, 124.2 165.3\nQ 124.9 165.0, 125.7 165.0\nQ 126.8 165.0, 127.4 165.6\nQ 128.0 166.1, 128.0 167.2\nQ 128.0 168.3, 127.2 169.2\nQ 126.5 170.2, 124.8 171.4\nL 128.1 171.4\nL 128.1 172.2\nL 123.3 172.2\nL 123.3 171.6\nQ 124.6 170.6, 125.4 169.9\nQ 126.2 169.2, 126.6 168.5\nQ 127.0 167.9, 127.0 167.2\nQ 127.0 166.5, 126.7 166.2\nQ 126.3 165.8, 125.7 165.8\nQ 125.1 165.8, 124.8 166.0\nQ 124.4 166.2, 124.1 166.8\nL 123.3 166.4\n' fill='#0000FF'/>\n<path class='atom-5' d='M 211.9 167.7\nL 215.5 173.5\nQ 215.8 174.1, 216.4 175.1\nQ 217.0 176.1, 217.0 176.2\nL 217.0 167.7\nL 218.5 167.7\nL 218.5 178.6\nL 217.0 178.6\nL 213.1 172.3\nQ 212.7 171.6, 212.2 170.7\nQ 211.8 169.9, 211.6 169.6\nL 211.6 178.6\nL 210.2 178.6\nL 210.2 167.7\nL 211.9 167.7\n' fill='#000000'/>\n<path class='atom-5' d='M 220.6 167.7\nL 222.0 167.7\nL 222.0 172.4\nL 227.6 172.4\nL 227.6 167.7\nL 229.1 167.7\nL 229.1 178.6\nL 227.6 178.6\nL 227.6 173.6\nL 222.0 173.6\nL 222.0 178.6\nL 220.6 178.6\nL 220.6 167.7\n' fill='#000000'/>\n<path class='atom-13' d='M 71.8 64.1\nQ 71.8 61.5, 73.1 60.0\nQ 74.4 58.5, 76.8 58.5\nQ 79.2 58.5, 80.5 60.0\nQ 81.8 61.5, 81.8 64.1\nQ 81.8 66.7, 80.5 68.2\nQ 79.2 69.7, 76.8 69.7\nQ 74.4 69.7, 73.1 68.2\nQ 71.8 66.7, 71.8 64.1\nM 76.8 68.5\nQ 78.4 68.5, 79.3 67.4\nQ 80.2 66.3, 80.2 64.1\nQ 80.2 61.9, 79.3 60.9\nQ 78.4 59.8, 76.8 59.8\nQ 75.1 59.8, 74.2 60.8\nQ 73.3 61.9, 73.3 64.1\nQ 73.3 66.3, 74.2 67.4\nQ 75.1 68.5, 76.8 68.5\n' fill='#FF0000'/>\n<path class='atom-14' d='M 25.6 115.0\nL 27.1 115.0\nL 27.1 119.7\nL 32.6 119.7\nL 32.6 115.0\nL 34.1 115.0\nL 34.1 125.9\nL 32.6 125.9\nL 32.6 120.9\nL 27.1 120.9\nL 27.1 125.9\nL 25.6 125.9\nL 25.6 115.0\n' fill='#FF0000'/>\n<path class='atom-14' d='M 36.4 120.5\nQ 36.4 117.8, 37.6 116.4\nQ 38.9 114.9, 41.4 114.9\nQ 43.8 114.9, 45.1 116.4\nQ 46.4 117.8, 46.4 120.5\nQ 46.4 123.1, 45.0 124.6\nQ 43.7 126.1, 41.4 126.1\nQ 39.0 126.1, 37.6 124.6\nQ 36.4 123.1, 36.4 120.5\nM 41.4 124.9\nQ 43.0 124.9, 43.9 123.8\nQ 44.8 122.6, 44.8 120.5\nQ 44.8 118.3, 43.9 117.2\nQ 43.0 116.2, 41.4 116.2\nQ 39.7 116.2, 38.8 117.2\nQ 37.9 118.3, 37.9 120.5\nQ 37.9 122.7, 38.8 123.8\nQ 39.7 124.9, 41.4 124.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 3.0247,
          "y": -1.5385,
          "z": -1.2262,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 2.0168,
          "y": -0.4993,
          "z": -0.8802,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 1.3839,
          "y": -0.7689,
          "z": 0.4943,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 0.1692,
          "y": 0.0665,
          "z": 0.7595,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 0.1216,
          "y": 1.2323,
          "z": 1.4987,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "N",
          "x": -1.1669,
          "y": 1.6943,
          "z": 1.4907,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": -1.9732,
          "y": 0.8447,
          "z": 0.7707,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "C",
          "x": -3.3455,
          "y": 0.9156,
          "z": 0.5026,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "C",
          "x": -3.9075,
          "y": -0.1018,
          "z": -0.2738,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 9,
          "sym": "C",
          "x": -3.1259,
          "y": -1.1459,
          "z": -0.7618,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 10,
          "sym": "C",
          "x": -1.755,
          "y": -1.2008,
          "z": -0.4844,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "C",
          "x": -1.163,
          "y": -0.1875,
          "z": 0.2978,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "C",
          "x": 2.692,
          "y": 0.8758,
          "z": -0.8807,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "O",
          "x": 2.2637,
          "y": 1.9077,
          "z": -1.3721,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 14,
          "sym": "O",
          "x": 3.8847,
          "y": 0.8799,
          "z": -0.2355,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 15,
          "sym": "H",
          "x": 2.6453,
          "y": -2.4616,
          "z": -1.0261,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 16,
          "sym": "H",
          "x": 3.8273,
          "y": -1.4102,
          "z": -0.6047,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 1.2607,
          "y": -0.5015,
          "z": -1.6732,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 1.09,
          "y": -1.8247,
          "z": 0.5658,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": 2.1185,
          "y": -0.6041,
          "z": 1.2939,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": 0.896,
          "y": 1.7788,
          "z": 2.0206,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": -1.4865,
          "y": 2.5389,
          "z": 1.9439,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 22,
          "sym": "H",
          "x": -3.9565,
          "y": 1.7294,
          "z": 0.8789,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 23,
          "sym": "H",
          "x": -4.9706,
          "y": -0.0751,
          "z": -0.5014,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 24,
          "sym": "H",
          "x": -3.5827,
          "y": -1.9258,
          "z": -1.3659,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 25,
          "sym": "H",
          "x": -1.1571,
          "y": -2.0193,
          "z": -0.8735,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 26,
          "sym": "H",
          "x": 4.196,
          "y": 1.8012,
          "z": -0.3577,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "AROMATIC"
        },
        {
          "source": 4,
          "target": 5,
          "type": "AROMATIC"
        },
        {
          "source": 5,
          "target": 6,
          "type": "AROMATIC"
        },
        {
          "source": 6,
          "target": 7,
          "type": "AROMATIC"
        },
        {
          "source": 7,
          "target": 8,
          "type": "AROMATIC"
        },
        {
          "source": 8,
          "target": 9,
          "type": "AROMATIC"
        },
        {
          "source": 9,
          "target": 10,
          "type": "AROMATIC"
        },
        {
          "source": 10,
          "target": 11,
          "type": "AROMATIC"
        },
        {
          "source": 1,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 12,
          "target": 13,
          "type": "DOUBLE"
        },
        {
          "source": 12,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 11,
          "target": 3,
          "type": "AROMATIC"
        },
        {
          "source": 11,
          "target": 6,
          "type": "AROMATIC"
        },
        {
          "source": 0,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 21,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 22,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 23,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 24,
          "type": "SINGLE"
        },
        {
          "source": 10,
          "target": 25,
          "type": "SINGLE"
        },
        {
          "source": 14,
          "target": 26,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "ser",
    "nameEn": "Serine",
    "nameZh": "絲胺酸",
    "code3": "Ser",
    "code1": "S",
    "category": "極性不帶電側鏈",
    "categoryEn": "Polar, uncharged R groups",
    "categoryKey": "polar_uncharged",
    "categoryColor": "#06b6d4",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "N[C@@H](CO)C(=O)O",
    "formula": "C3H7NO3",
    "mw": 105.09,
    "pI": 5.68,
    "pK1": 2.21,
    "pK2": 9.15,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-OH",
    "sideChainGroup": "羥甲基 (Primary alcohol 伯醇羥基)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "S 代表 Serine。側鏈為親水性羥基（-OH），像絲一樣柔和。",
    "mnemonicFormula": "Alanine 丙胺酸甲基上的一個 H 被 -OH 取代，即為絲胺酸。",
    "examNotes": [
      "⭐【酵素催化三聯體 (Catalytic Triad)】：胰凝乳蛋白酶（Chymotrypsin）等絲胺酸蛋白酶中，Ser195 作為親核試劑反覆進攻肽鍵羰基碳完成催化剪切。",
      "⭐【可逆磷酸化位點】：蛋白質激酶（Ser/Thr Kinase）將磷酸基團轉移至 Ser 的 -OH 上，是真核細胞調控代謝的最普遍機制。",
      "⭐【O-醣基化 (O-linked Glycosylation)】：側鏈羥基可與 N-乙醯半乳糖胺形成 O-醣苷鍵。"
    ],
    "functions": "酵素活性催化核心、可逆磷酸化訊息開關、細胞膜鞘磷脂合成原料。",
    "tags": [
      "極性不帶電",
      "含羥基 -OH",
      "催化三聯體",
      "O-醣基化"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 161.2,128.5 L 160.5,128.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 162.3,132.0 L 160.9,132.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 163.4,135.5 L 161.4,135.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 164.5,139.0 L 161.9,139.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 165.7,142.4 L 162.3,143.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 166.8,145.9 L 162.8,146.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 167.9,149.4 L 163.3,150.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 169.1,152.9 L 163.7,154.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 170.2,156.4 L 164.2,157.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 171.3,159.8 L 164.6,161.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 172.5,163.3 L 165.1,165.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 173.6,166.8 L 165.6,168.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 174.7,170.3 L 166.0,172.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 175.9,173.8 L 166.5,175.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 160.0,125.1 L 207.1,81.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 207.1,81.7 L 232.7,89.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 232.7,89.7 L 258.3,97.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-1 atom-4' d='M 160.0,125.1 L 98.9,105.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 104.2,107.6 L 98.1,80.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 98.1,80.5 L 92.0,53.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 94.8,109.7 L 88.7,82.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 88.7,82.6 L 82.7,55.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 98.9,105.9 L 80.3,123.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 80.3,123.1 L 61.7,140.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 162.4,122.9 L 160.0,125.1 L 157.0,124.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 204.8,83.8 L 207.1,81.7 L 208.4,82.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 102.0,106.9 L 98.9,105.9 L 98.0,106.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 170.3 179.0\nL 175.8 188.0\nQ 176.4 188.9, 177.3 190.5\nQ 178.2 192.1, 178.2 192.2\nL 178.2 179.0\nL 180.5 179.0\nL 180.5 196.0\nL 178.2 196.0\nL 172.2 186.2\nQ 171.5 185.0, 170.7 183.7\nQ 170.0 182.4, 169.8 182.0\nL 169.8 196.0\nL 167.6 196.0\nL 167.6 179.0\nL 170.3 179.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 183.7 179.0\nL 186.0 179.0\nL 186.0 186.3\nL 194.7 186.3\nL 194.7 179.0\nL 197.0 179.0\nL 197.0 196.0\nL 194.7 196.0\nL 194.7 188.2\nL 186.0 188.2\nL 186.0 196.0\nL 183.7 196.0\nL 183.7 179.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 200.3 195.4\nQ 200.8 194.4, 201.7 193.8\nQ 202.7 193.2, 204.1 193.2\nQ 205.8 193.2, 206.7 194.1\nQ 207.7 195.0, 207.7 196.6\nQ 207.7 198.3, 206.4 199.9\nQ 205.2 201.4, 202.7 203.3\nL 207.9 203.3\nL 207.9 204.5\nL 200.3 204.5\nL 200.3 203.5\nQ 202.4 202.0, 203.6 200.9\nQ 204.9 199.8, 205.5 198.8\nQ 206.1 197.8, 206.1 196.7\nQ 206.1 195.7, 205.6 195.0\nQ 205.0 194.4, 204.1 194.4\nQ 203.2 194.4, 202.6 194.8\nQ 202.0 195.2, 201.6 196.0\nL 200.3 195.4\n' fill='#0000FF'/>\n<path class='atom-3' d='M 260.4 100.8\nQ 260.4 96.7, 262.5 94.5\nQ 264.5 92.2, 268.2 92.2\nQ 272.0 92.2, 274.0 94.5\nQ 276.0 96.7, 276.0 100.8\nQ 276.0 105.0, 274.0 107.3\nQ 272.0 109.6, 268.2 109.6\nQ 264.5 109.6, 262.5 107.3\nQ 260.4 105.0, 260.4 100.8\nM 268.2 107.7\nQ 270.8 107.7, 272.2 106.0\nQ 273.6 104.2, 273.6 100.8\nQ 273.6 97.5, 272.2 95.8\nQ 270.8 94.1, 268.2 94.1\nQ 265.6 94.1, 264.2 95.8\nQ 262.8 97.5, 262.8 100.8\nQ 262.8 104.3, 264.2 106.0\nQ 265.6 107.7, 268.2 107.7\n' fill='#FF0000'/>\n<path class='atom-3' d='M 278.7 92.4\nL 281.0 92.4\nL 281.0 99.6\nL 289.7 99.6\nL 289.7 92.4\nL 292.0 92.4\nL 292.0 109.4\nL 289.7 109.4\nL 289.7 101.5\nL 281.0 101.5\nL 281.0 109.4\nL 278.7 109.4\nL 278.7 92.4\n' fill='#FF0000'/>\n<path class='atom-5' d='M 77.1 43.5\nQ 77.1 39.4, 79.1 37.2\nQ 81.1 34.9, 84.9 34.9\nQ 88.7 34.9, 90.7 37.2\nQ 92.7 39.4, 92.7 43.5\nQ 92.7 47.6, 90.7 50.0\nQ 88.6 52.3, 84.9 52.3\nQ 81.1 52.3, 79.1 50.0\nQ 77.1 47.7, 77.1 43.5\nM 84.9 50.4\nQ 87.5 50.4, 88.9 48.7\nQ 90.3 46.9, 90.3 43.5\nQ 90.3 40.2, 88.9 38.5\nQ 87.5 36.8, 84.9 36.8\nQ 82.3 36.8, 80.9 38.5\nQ 79.5 40.2, 79.5 43.5\nQ 79.5 47.0, 80.9 48.7\nQ 82.3 50.4, 84.9 50.4\n' fill='#FF0000'/>\n<path class='atom-6' d='M 27.2 140.9\nL 29.5 140.9\nL 29.5 148.1\nL 38.2 148.1\nL 38.2 140.9\nL 40.5 140.9\nL 40.5 157.9\nL 38.2 157.9\nL 38.2 150.1\nL 29.5 150.1\nL 29.5 157.9\nL 27.2 157.9\nL 27.2 140.9\n' fill='#FF0000'/>\n<path class='atom-6' d='M 44.0 149.4\nQ 44.0 145.3, 46.0 143.0\nQ 48.0 140.7, 51.8 140.7\nQ 55.6 140.7, 57.6 143.0\nQ 59.6 145.3, 59.6 149.4\nQ 59.6 153.5, 57.6 155.9\nQ 55.5 158.2, 51.8 158.2\nQ 48.1 158.2, 46.0 155.9\nQ 44.0 153.5, 44.0 149.4\nM 51.8 156.3\nQ 54.4 156.3, 55.8 154.5\nQ 57.2 152.8, 57.2 149.4\nQ 57.2 146.0, 55.8 144.4\nQ 54.4 142.7, 51.8 142.7\nQ 49.2 142.7, 47.8 144.3\nQ 46.4 146.0, 46.4 149.4\nQ 46.4 152.8, 47.8 154.5\nQ 49.2 156.3, 51.8 156.3\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 200.6,73.5 L 204.7,91.5 L 162.2,130.7 L 151.3,118.9 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 200.6,73.5 L 264.6,93.5 L 259.8,108.8 L 204.7,91.5 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='202.7' cy='82.5' rx='12.5' ry='12.5' class='atom-2'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='270.2' cy='101.3' rx='22.3' ry='12.5' class='atom-3'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 157.9,128.4 L 157.2,128.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 159.1,132.1 L 157.7,132.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 160.3,135.7 L 158.2,136.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 161.5,139.3 L 158.7,140.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 162.7,143.0 L 159.2,143.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 163.9,146.6 L 159.6,147.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 165.0,150.3 L 160.1,151.4' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 166.2,153.9 L 160.6,155.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 167.4,157.5 L 161.1,158.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 168.6,161.2 L 161.6,162.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 169.8,164.8 L 162.1,166.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 171.0,168.4 L 162.5,170.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 172.2,172.1 L 163.0,174.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 156.8,124.8 L 202.7,82.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 202.7,82.5 L 252.4,98.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-1 atom-4' d='M 156.8,124.8 L 97.2,106.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 102.3,107.8 L 96.4,81.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 96.4,81.5 L 90.5,55.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 93.2,109.9 L 87.3,83.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 87.3,83.5 L 81.4,57.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 97.2,106.2 L 79.2,122.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 79.2,122.8 L 61.1,139.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 159.0,122.7 L 156.8,124.8 L 153.8,123.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 200.4,84.6 L 202.7,82.5 L 205.1,83.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 100.2,107.1 L 97.2,106.2 L 96.3,107.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 166.7 177.2\nL 172.2 186.2\nQ 172.8 187.1, 173.7 188.7\nQ 174.6 190.3, 174.6 190.4\nL 174.6 177.2\nL 176.9 177.2\nL 176.9 194.2\nL 174.5 194.2\nL 168.6 184.4\nQ 167.9 183.2, 167.1 181.9\nQ 166.4 180.6, 166.2 180.2\nL 166.2 194.2\nL 164.0 194.2\nL 164.0 177.2\nL 166.7 177.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 180.1 177.2\nL 182.4 177.2\nL 182.4 184.4\nL 191.1 184.4\nL 191.1 177.2\nL 193.4 177.2\nL 193.4 194.2\nL 191.1 194.2\nL 191.1 186.4\nL 182.4 186.4\nL 182.4 194.2\nL 180.1 194.2\nL 180.1 177.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 196.7 193.6\nQ 197.1 192.5, 198.1 192.0\nQ 199.1 191.4, 200.5 191.4\nQ 202.2 191.4, 203.1 192.3\nQ 204.1 193.2, 204.1 194.8\nQ 204.1 196.5, 202.8 198.0\nQ 201.6 199.6, 199.1 201.4\nL 204.2 201.4\nL 204.2 202.7\nL 196.7 202.7\nL 196.7 201.6\nQ 198.8 200.1, 200.0 199.0\nQ 201.3 197.9, 201.9 196.9\nQ 202.5 195.9, 202.5 194.9\nQ 202.5 193.8, 201.9 193.2\nQ 201.4 192.6, 200.5 192.6\nQ 199.6 192.6, 199.0 193.0\nQ 198.4 193.4, 197.9 194.2\nL 196.7 193.6\n' fill='#0000FF'/>\n<path class='atom-3' d='M 254.4 101.2\nQ 254.4 97.1, 256.4 94.8\nQ 258.5 92.6, 262.2 92.6\nQ 266.0 92.6, 268.0 94.8\nQ 270.0 97.1, 270.0 101.2\nQ 270.0 105.3, 268.0 107.7\nQ 265.9 110.0, 262.2 110.0\nQ 258.5 110.0, 256.4 107.7\nQ 254.4 105.4, 254.4 101.2\nM 262.2 108.1\nQ 264.8 108.1, 266.2 106.4\nQ 267.6 104.6, 267.6 101.2\nQ 267.6 97.9, 266.2 96.2\nQ 264.8 94.5, 262.2 94.5\nQ 259.6 94.5, 258.2 96.2\nQ 256.8 97.8, 256.8 101.2\nQ 256.8 104.6, 258.2 106.4\nQ 259.6 108.1, 262.2 108.1\n' fill='#000000'/>\n<path class='atom-3' d='M 272.7 92.8\nL 275.0 92.8\nL 275.0 100.0\nL 283.7 100.0\nL 283.7 92.8\nL 286.0 92.8\nL 286.0 109.7\nL 283.7 109.7\nL 283.7 101.9\nL 275.0 101.9\nL 275.0 109.7\nL 272.7 109.7\nL 272.7 92.8\n' fill='#000000'/>\n<path class='atom-5' d='M 75.7 45.3\nQ 75.7 41.3, 77.7 39.0\nQ 79.8 36.7, 83.5 36.7\nQ 87.3 36.7, 89.3 39.0\nQ 91.3 41.3, 91.3 45.3\nQ 91.3 49.5, 89.3 51.8\nQ 87.2 54.2, 83.5 54.2\nQ 79.8 54.2, 77.7 51.8\nQ 75.7 49.5, 75.7 45.3\nM 83.5 52.2\nQ 86.1 52.2, 87.5 50.5\nQ 88.9 48.8, 88.9 45.3\nQ 88.9 42.0, 87.5 40.3\nQ 86.1 38.6, 83.5 38.6\nQ 80.9 38.6, 79.5 40.3\nQ 78.1 42.0, 78.1 45.3\nQ 78.1 48.8, 79.5 50.5\nQ 80.9 52.2, 83.5 52.2\n' fill='#FF0000'/>\n<path class='atom-6' d='M 26.7 140.1\nL 29.0 140.1\nL 29.0 147.3\nL 37.7 147.3\nL 37.7 140.1\nL 40.0 140.1\nL 40.0 157.1\nL 37.7 157.1\nL 37.7 149.2\nL 29.0 149.2\nL 29.0 157.1\nL 26.7 157.1\nL 26.7 140.1\n' fill='#FF0000'/>\n<path class='atom-6' d='M 43.5 148.5\nQ 43.5 144.4, 45.5 142.2\nQ 47.5 139.9, 51.3 139.9\nQ 55.0 139.9, 57.1 142.2\nQ 59.1 144.4, 59.1 148.5\nQ 59.1 152.6, 57.0 155.0\nQ 55.0 157.3, 51.3 157.3\nQ 47.5 157.3, 45.5 155.0\nQ 43.5 152.7, 43.5 148.5\nM 51.3 155.4\nQ 53.9 155.4, 55.3 153.7\nQ 56.7 151.9, 56.7 148.5\nQ 56.7 145.2, 55.3 143.5\nQ 53.9 141.8, 51.3 141.8\nQ 48.7 141.8, 47.3 143.5\nQ 45.9 145.2, 45.9 148.5\nQ 45.9 151.9, 47.3 153.7\nQ 48.7 155.4, 51.3 155.4\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -0.715,
          "y": 1.4683,
          "z": -0.3433,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.1693,
          "y": 0.4053,
          "z": 0.5383,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -1.1044,
          "y": -0.8126,
          "z": 0.5578,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "O",
          "x": -1.3121,
          "y": -1.3304,
          "z": -0.7608,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 1.2258,
          "y": -0.0202,
          "z": 0.0743,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 5,
          "sym": "O",
          "x": 1.7161,
          "y": -1.1354,
          "z": 0.158,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 6,
          "sym": "O",
          "x": 1.944,
          "y": 1.0003,
          "z": -0.4505,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "H",
          "x": 0.0673,
          "y": 2.0642,
          "z": -0.6272,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": -1.0452,
          "y": 1.0133,
          "z": -1.1991,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -0.0637,
          "y": 0.8083,
          "z": 1.5512,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -2.085,
          "y": -0.5282,
          "z": 0.9546,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.7112,
          "y": -1.6175,
          "z": 1.1886,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -0.5529,
          "y": -1.9104,
          "z": -0.9576,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 2.8056,
          "y": 0.595,
          "z": -0.6842,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "DOUBLE"
        },
        {
          "source": 4,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 13,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "thr",
    "nameEn": "Threonine",
    "nameZh": "酥胺酸 (蘇胺酸)",
    "code3": "Thr",
    "code1": "T",
    "category": "極性不帶電側鏈",
    "categoryEn": "Polar, uncharged R groups",
    "categoryKey": "polar_uncharged",
    "categoryColor": "#06b6d4",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H]([C@H](O)C)C(=O)O",
    "formula": "C4H9NO3",
    "mw": 119.12,
    "pI": 5.87,
    "pK1": 2.11,
    "pK2": 9.62,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH(OH)-CH3",
    "sideChainGroup": "仲醇羥基 (Secondary alcohol group)",
    "chiralCenters": 2,
    "absorption": "無",
    "mnemonicCode": "T 代表 Threonine。包含字母 T 開頭。",
    "mnemonicFormula": "側鏈含一個羥基與一個甲基，形狀類似三叉分支。",
    "examNotes": [
      "⭐【雙手性中心 (Two Chiral Centers)】：與 Isoleucine 並列為 20 種胺基酸中「唯二具有兩個立體中心（Cα 與 Cβ）」的胺基酸！",
      "⭐【極性仲醇羥基】：羥基位於二級碳上，可形成分子內/分子間氫鍵，亦是磷酸化及 O-醣基化受體。",
      "⭐【必需胺基酸】：哺乳動物無法從頭合成，必須仰賴飲食攝取。"
    ],
    "functions": "黏蛋白黏液結構維持、磷酸化訊息轉導、抗體合成必備組分。",
    "tags": [
      "必需胺基酸",
      "雙手性中心",
      "含羥基 -OH",
      "O-醣基化"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 149.0,132.7 L 151.6,160.5 L 146.4,160.5 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 143.9,188.3 L 154.2,188.3 L 151.6,160.5 L 146.4,160.5 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 149.0,132.7 L 89.5,98.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 89.5,98.3 L 89.5,69.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 89.5,69.5 L 89.5,40.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 89.5,98.3 L 32.6,137.1 L 27.5,128.2 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-1 atom-5' d='M 149.0,132.7 L 208.5,98.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 213.7,101.3 L 213.7,71.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 213.7,71.0 L 213.7,40.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 203.3,101.3 L 203.3,71.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 203.3,71.0 L 203.3,40.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 208.5,98.3 L 233.2,112.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 233.2,112.6 L 257.9,126.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 146.0,131.0 L 149.0,132.7 L 152.0,131.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 92.5,100.0 L 89.5,98.3 L 89.5,96.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 205.5,100.0 L 208.5,98.3 L 209.7,99.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 145.3 192.9\nL 150.8 201.9\nQ 151.4 202.7, 152.3 204.4\nQ 153.2 206.0, 153.2 206.1\nL 153.2 192.9\nL 155.5 192.9\nL 155.5 209.9\nL 153.1 209.9\nL 147.2 200.0\nQ 146.5 198.9, 145.7 197.5\nQ 145.0 196.2, 144.8 195.8\nL 144.8 209.9\nL 142.6 209.9\nL 142.6 192.9\nL 145.3 192.9\n' fill='#0000FF'/>\n<path class='atom-0' d='M 158.7 192.9\nL 161.0 192.9\nL 161.0 200.1\nL 169.7 200.1\nL 169.7 192.9\nL 172.0 192.9\nL 172.0 209.9\nL 169.7 209.9\nL 169.7 202.0\nL 161.0 202.0\nL 161.0 209.9\nL 158.7 209.9\nL 158.7 192.9\n' fill='#0000FF'/>\n<path class='atom-0' d='M 175.3 209.3\nQ 175.7 208.2, 176.7 207.6\nQ 177.7 207.0, 179.1 207.0\nQ 180.8 207.0, 181.7 207.9\nQ 182.7 208.8, 182.7 210.5\nQ 182.7 212.1, 181.4 213.7\nQ 180.2 215.2, 177.7 217.1\nL 182.9 217.1\nL 182.9 218.3\nL 175.3 218.3\nL 175.3 217.3\nQ 177.4 215.8, 178.6 214.7\nQ 179.9 213.6, 180.5 212.6\nQ 181.1 211.6, 181.1 210.6\nQ 181.1 209.5, 180.5 208.9\nQ 180.0 208.3, 179.1 208.3\nQ 178.2 208.3, 177.6 208.6\nQ 177.0 209.0, 176.5 209.8\nL 175.3 209.3\n' fill='#0000FF'/>\n<path class='atom-3' d='M 81.7 29.7\nQ 81.7 25.6, 83.8 23.3\nQ 85.8 21.1, 89.5 21.1\nQ 93.3 21.1, 95.3 23.3\nQ 97.3 25.6, 97.3 29.7\nQ 97.3 33.8, 95.3 36.2\nQ 93.3 38.5, 89.5 38.5\nQ 85.8 38.5, 83.8 36.2\nQ 81.7 33.8, 81.7 29.7\nM 89.5 36.6\nQ 92.1 36.6, 93.5 34.9\nQ 94.9 33.1, 94.9 29.7\nQ 94.9 26.4, 93.5 24.7\nQ 92.1 23.0, 89.5 23.0\nQ 86.9 23.0, 85.5 24.7\nQ 84.1 26.3, 84.1 29.7\nQ 84.1 33.1, 85.5 34.9\nQ 86.9 36.6, 89.5 36.6\n' fill='#FF0000'/>\n<path class='atom-3' d='M 100.0 21.2\nL 102.3 21.2\nL 102.3 28.5\nL 111.0 28.5\nL 111.0 21.2\nL 113.3 21.2\nL 113.3 38.2\nL 111.0 38.2\nL 111.0 30.4\nL 102.3 30.4\nL 102.3 38.2\nL 100.0 38.2\nL 100.0 21.2\n' fill='#FF0000'/>\n<path class='atom-6' d='M 200.7 29.7\nQ 200.7 25.6, 202.7 23.3\nQ 204.7 21.1, 208.5 21.1\nQ 212.3 21.1, 214.3 23.3\nQ 216.3 25.6, 216.3 29.7\nQ 216.3 33.8, 214.3 36.2\nQ 212.2 38.5, 208.5 38.5\nQ 204.8 38.5, 202.7 36.2\nQ 200.7 33.8, 200.7 29.7\nM 208.5 36.6\nQ 211.1 36.6, 212.5 34.9\nQ 213.9 33.1, 213.9 29.7\nQ 213.9 26.4, 212.5 24.7\nQ 211.1 23.0, 208.5 23.0\nQ 205.9 23.0, 204.5 24.7\nQ 203.1 26.3, 203.1 29.7\nQ 203.1 33.1, 204.5 34.9\nQ 205.9 36.6, 208.5 36.6\n' fill='#FF0000'/>\n<path class='atom-7' d='M 260.2 132.7\nQ 260.2 128.6, 262.2 126.4\nQ 264.2 124.1, 268.0 124.1\nQ 271.8 124.1, 273.8 126.4\nQ 275.8 128.6, 275.8 132.7\nQ 275.8 136.8, 273.7 139.2\nQ 271.7 141.5, 268.0 141.5\nQ 264.2 141.5, 262.2 139.2\nQ 260.2 136.9, 260.2 132.7\nM 268.0 139.6\nQ 270.6 139.6, 272.0 137.9\nQ 273.4 136.1, 273.4 132.7\nQ 273.4 129.4, 272.0 127.7\nQ 270.6 126.0, 268.0 126.0\nQ 265.4 126.0, 264.0 127.7\nQ 262.6 129.4, 262.6 132.7\nQ 262.6 136.2, 264.0 137.9\nQ 265.4 139.6, 268.0 139.6\n' fill='#FF0000'/>\n<path class='atom-7' d='M 278.4 124.3\nL 280.7 124.3\nL 280.7 131.5\nL 289.4 131.5\nL 289.4 124.3\nL 291.7 124.3\nL 291.7 141.3\nL 289.4 141.3\nL 289.4 133.4\nL 280.7 133.4\nL 280.7 141.3\nL 278.4 141.3\nL 278.4 124.3\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 105.6,96.4 L 158.6,126.9 L 150.1,141.6 L 97.2,111.0 L 97.2,101.2 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 88.7,35.2 L 105.6,35.2 L 105.6,96.4 L 97.2,101.2 L 88.7,96.4 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-2 atom-4' d='M 88.7,96.4 L 97.2,101.2 L 97.2,111.0 L 44.2,141.6 L 35.8,126.9 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='97.2' cy='101.2' rx='13.2' ry='13.2' class='atom-2'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='105.1' cy='35.4' rx='22.3' ry='13.2' class='atom-3'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='40.0' cy='134.2' rx='13.2' ry='13.2' class='atom-4'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 154.3,134.2 L 156.8,160.8 L 151.9,160.8 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 149.4,187.4 L 159.3,187.4 L 156.8,160.8 L 151.9,160.8 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 154.3,134.2 L 97.2,101.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 97.2,101.2 L 97.2,46.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-2 atom-4' d='M 97.2,101.2 L 42.5,138.5 L 37.5,130.0 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-1 atom-5' d='M 154.3,134.2 L 211.5,101.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 216.5,104.1 L 216.5,75.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 216.5,75.2 L 216.5,46.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 206.5,104.1 L 206.5,75.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 206.5,75.2 L 206.5,46.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 211.5,101.2 L 235.1,114.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-5 atom-7' d='M 235.1,114.9 L 258.7,128.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 151.5,132.6 L 154.3,134.2 L 157.2,132.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 100.0,102.9 L 97.2,101.2 L 97.2,98.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 208.6,102.9 L 211.5,101.2 L 212.7,101.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 150.6 191.8\nL 156.1 200.8\nQ 156.7 201.6, 157.6 203.3\nQ 158.5 204.9, 158.5 205.0\nL 158.5 191.8\nL 160.8 191.8\nL 160.8 208.8\nL 158.4 208.8\nL 152.5 198.9\nQ 151.8 197.8, 151.0 196.4\nQ 150.3 195.1, 150.1 194.7\nL 150.1 208.8\nL 147.9 208.8\nL 147.9 191.8\nL 150.6 191.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 164.0 191.8\nL 166.3 191.8\nL 166.3 199.0\nL 175.0 199.0\nL 175.0 191.8\nL 177.3 191.8\nL 177.3 208.8\nL 175.0 208.8\nL 175.0 200.9\nL 166.3 200.9\nL 166.3 208.8\nL 164.0 208.8\nL 164.0 191.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 180.6 208.2\nQ 181.1 207.1, 182.0 206.5\nQ 183.0 205.9, 184.4 205.9\nQ 186.1 205.9, 187.0 206.8\nQ 188.0 207.7, 188.0 209.4\nQ 188.0 211.0, 186.7 212.6\nQ 185.5 214.1, 183.0 216.0\nL 188.2 216.0\nL 188.2 217.2\nL 180.6 217.2\nL 180.6 216.2\nQ 182.7 214.7, 183.9 213.6\nQ 185.2 212.5, 185.8 211.5\nQ 186.4 210.5, 186.4 209.5\nQ 186.4 208.4, 185.9 207.8\nQ 185.3 207.2, 184.4 207.2\nQ 183.5 207.2, 182.9 207.5\nQ 182.3 207.9, 181.8 208.7\nL 180.6 208.2\n' fill='#0000FF'/>\n<path class='atom-3' d='M 89.4 35.3\nQ 89.4 31.2, 91.4 28.9\nQ 93.4 26.6, 97.2 26.6\nQ 100.9 26.6, 102.9 28.9\nQ 105.0 31.2, 105.0 35.3\nQ 105.0 39.4, 102.9 41.8\nQ 100.9 44.1, 97.2 44.1\nQ 93.4 44.1, 91.4 41.8\nQ 89.4 39.4, 89.4 35.3\nM 97.2 42.2\nQ 99.8 42.2, 101.1 40.4\nQ 102.6 38.7, 102.6 35.3\nQ 102.6 31.9, 101.1 30.3\nQ 99.8 28.6, 97.2 28.6\nQ 94.6 28.6, 93.2 30.2\nQ 91.8 31.9, 91.8 35.3\nQ 91.8 38.7, 93.2 40.4\nQ 94.6 42.2, 97.2 42.2\n' fill='#000000'/>\n<path class='atom-3' d='M 107.6 26.8\nL 109.9 26.8\nL 109.9 34.0\nL 118.6 34.0\nL 118.6 26.8\nL 120.9 26.8\nL 120.9 43.8\nL 118.6 43.8\nL 118.6 36.0\nL 109.9 36.0\nL 109.9 43.8\nL 107.6 43.8\nL 107.6 26.8\n' fill='#000000'/>\n<path class='atom-6' d='M 203.7 35.3\nQ 203.7 31.2, 205.7 28.9\nQ 207.7 26.6, 211.5 26.6\nQ 215.3 26.6, 217.3 28.9\nQ 219.3 31.2, 219.3 35.3\nQ 219.3 39.4, 217.3 41.8\nQ 215.2 44.1, 211.5 44.1\nQ 207.8 44.1, 205.7 41.8\nQ 203.7 39.4, 203.7 35.3\nM 211.5 42.2\nQ 214.1 42.2, 215.5 40.4\nQ 216.9 38.7, 216.9 35.3\nQ 216.9 31.9, 215.5 30.3\nQ 214.1 28.6, 211.5 28.6\nQ 208.9 28.6, 207.5 30.2\nQ 206.1 31.9, 206.1 35.3\nQ 206.1 38.7, 207.5 40.4\nQ 208.9 42.2, 211.5 42.2\n' fill='#FF0000'/>\n<path class='atom-7' d='M 260.9 134.3\nQ 260.9 130.2, 262.9 127.9\nQ 264.9 125.7, 268.7 125.7\nQ 272.4 125.7, 274.5 127.9\nQ 276.5 130.2, 276.5 134.3\nQ 276.5 138.4, 274.4 140.8\nQ 272.4 143.1, 268.7 143.1\nQ 264.9 143.1, 262.9 140.8\nQ 260.9 138.4, 260.9 134.3\nM 268.7 141.2\nQ 271.3 141.2, 272.7 139.5\nQ 274.1 137.7, 274.1 134.3\nQ 274.1 131.0, 272.7 129.3\nQ 271.3 127.6, 268.7 127.6\nQ 266.1 127.6, 264.7 129.3\nQ 263.3 130.9, 263.3 134.3\nQ 263.3 137.7, 264.7 139.5\nQ 266.1 141.2, 268.7 141.2\n' fill='#FF0000'/>\n<path class='atom-7' d='M 279.1 125.8\nL 281.4 125.8\nL 281.4 133.1\nL 290.1 133.1\nL 290.1 125.8\nL 292.4 125.8\nL 292.4 142.8\nL 290.1 142.8\nL 290.1 135.0\nL 281.4 135.0\nL 281.4 142.8\nL 279.1 142.8\nL 279.1 125.8\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 0.5269,
          "y": 1.5788,
          "z": -0.3274,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 0.4103,
          "y": 0.3333,
          "z": 0.4836,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.7481,
          "y": -0.5545,
          "z": -0.0205,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "O",
          "x": -0.6338,
          "y": -0.7236,
          "z": -1.4438,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -2.1121,
          "y": 0.0582,
          "z": 0.2825,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": 1.7152,
          "y": -0.4724,
          "z": 0.4547,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 6,
          "sym": "O",
          "x": 1.8736,
          "y": -1.6162,
          "z": 0.8533,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "O",
          "x": 2.7747,
          "y": 0.2289,
          "z": -0.0154,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": 0.3962,
          "y": 1.2875,
          "z": -1.3024,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": 1.5079,
          "y": 1.8709,
          "z": -0.2804,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": 0.2534,
          "y": 0.6217,
          "z": 1.5291,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.6934,
          "y": -1.551,
          "z": 0.4323,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -1.3817,
          "y": -1.2779,
          "z": -1.7284,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -2.2503,
          "y": 1.0087,
          "z": -0.2436,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -2.9118,
          "y": -0.6061,
          "z": -0.0632,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -2.2423,
          "y": 0.225,
          "z": 1.356,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": 3.5153,
          "y": -0.4114,
          "z": 0.0335,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 6,
          "type": "DOUBLE"
        },
        {
          "source": 5,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 16,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "cys",
    "nameEn": "Cysteine",
    "nameZh": "半胱胺酸",
    "code3": "Cys",
    "code1": "C",
    "category": "極性不帶電側鏈",
    "categoryEn": "Polar, uncharged R groups",
    "categoryKey": "polar_uncharged",
    "categoryColor": "#06b6d4",
    "essential": false,
    "essentialType": "條件必需 / 非必需",
    "smiles": "N[C@@H](CS)C(=O)O",
    "formula": "C3H7NO2S",
    "mw": 121.16,
    "pI": 5.07,
    "pK1": 1.96,
    "pK2": 8.18,
    "pKR": 8.18,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-SH",
    "sideChainGroup": "巰基 (Thiol / Sulfhydryl group)",
    "chiralCenters": 1,
    "absorption": "微弱 (雙硫鍵在 250nm 有微弱吸收)",
    "mnemonicCode": "C 代表 Cysteine。側鏈帶硫氫基（-SH），如同兩隻手能互相扣成「雙硫鍵」。",
    "mnemonicFormula": "Serine 絲胺酸的氧（O）換成硫（S），即為半胱胺酸。",
    "examNotes": [
      "⭐【雙硫鍵 (Disulfide Bond) 與 Cystine】：兩個 Cysteine 殘基的側鏈 -SH 在氧化條件下脫氫，形成共價共軛雙硫鍵（-S-S-），生成「胱胺酸 (Cystine)」！對穩定分泌性蛋白質與細胞外受體的三級/四級結構至關重要（例如抗體、胰島素）！",
      "⭐【CIP 立體化學唯一 (R) 構型】：天然 L-胺基酸在 Cahn-Ingold-Prelog 系統中幾乎全為 (S)，唯獨 L-Cysteine 因硫原子原子序數大（S=16 > O=8），使得 -CH2SH 優先級高於 -COOH，立體化學標記為 (R) 構型！",
      "⭐【側鏈弱酸解離 (pKR = 8.18)】：在微鹼性環境下解離生成硫醇陰離子（-S⁻），是強親核試劑（如半胱胺酸蛋白酶 Caspase 催化中心）；亦是體內抗氧化劑穀胱甘肽 (GSH) 的活性核心！"
    ],
    "functions": "構成雙硫鍵穩定空間架構、穀胱甘肽 (GSH) 抗氧化防禦、重金屬螯合。",
    "tags": [
      "含硫 -SH",
      "雙硫鍵 Cystine",
      "唯一 (R) 構型",
      "穀胱甘肽 GSH"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 162.5,128.7 L 161.8,128.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 163.6,132.2 L 162.3,132.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 164.8,135.7 L 162.8,136.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 165.9,139.2 L 163.2,139.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 167.1,142.8 L 163.7,143.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 168.2,146.3 L 164.2,147.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 169.4,149.8 L 164.6,150.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 170.5,153.3 L 165.1,154.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 171.7,156.9 L 165.6,158.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 172.8,160.4 L 166.0,161.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 173.9,163.9 L 166.5,165.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 175.1,167.4 L 167.0,169.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 176.2,170.9 L 167.4,172.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 177.4,174.5 L 167.9,176.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 161.3,125.2 L 209.0,81.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 209.0,81.3 L 236.0,89.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 236.0,89.8 L 263.1,98.2' style='fill:none;fill-rule:evenodd;stroke:#CCCC00;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-1 atom-4' d='M 161.3,125.2 L 99.6,105.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 104.9,107.5 L 98.8,80.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 98.8,80.1 L 92.6,52.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 95.5,109.6 L 89.3,82.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 89.3,82.2 L 83.1,54.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 99.6,105.8 L 80.7,123.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 80.7,123.2 L 61.9,140.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 163.7,123.0 L 161.3,125.2 L 158.3,124.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 206.6,83.5 L 209.0,81.3 L 210.3,81.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 102.7,106.8 L 99.6,105.8 L 98.6,106.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 171.8 179.8\nL 177.3 188.8\nQ 177.9 189.7, 178.8 191.3\nQ 179.7 192.9, 179.7 193.0\nL 179.7 179.8\nL 182.0 179.8\nL 182.0 196.8\nL 179.6 196.8\nL 173.7 187.0\nQ 173.0 185.8, 172.2 184.5\nQ 171.5 183.2, 171.3 182.8\nL 171.3 196.8\nL 169.1 196.8\nL 169.1 179.8\nL 171.8 179.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 185.2 179.8\nL 187.5 179.8\nL 187.5 187.0\nL 196.2 187.0\nL 196.2 179.8\nL 198.5 179.8\nL 198.5 196.8\nL 196.2 196.8\nL 196.2 188.9\nL 187.5 188.9\nL 187.5 196.8\nL 185.2 196.8\nL 185.2 179.8\n' fill='#0000FF'/>\n<path class='atom-0' d='M 201.8 196.2\nQ 202.2 195.1, 203.2 194.6\nQ 204.2 194.0, 205.6 194.0\nQ 207.3 194.0, 208.2 194.9\nQ 209.2 195.8, 209.2 197.4\nQ 209.2 199.1, 207.9 200.6\nQ 206.7 202.2, 204.2 204.0\nL 209.4 204.0\nL 209.4 205.3\nL 201.8 205.3\nL 201.8 204.2\nQ 203.9 202.7, 205.1 201.6\nQ 206.4 200.5, 207.0 199.5\nQ 207.6 198.5, 207.6 197.5\nQ 207.6 196.4, 207.0 195.8\nQ 206.5 195.2, 205.6 195.2\nQ 204.7 195.2, 204.1 195.6\nQ 203.5 195.9, 203.0 196.8\nL 201.8 196.2\n' fill='#0000FF'/>\n<path class='atom-3' d='M 265.9 106.5\nQ 266.1 106.5, 266.9 106.9\nQ 267.7 107.2, 268.6 107.4\nQ 269.5 107.6, 270.3 107.6\nQ 271.9 107.6, 272.9 106.9\nQ 273.8 106.1, 273.8 104.7\nQ 273.8 103.8, 273.3 103.2\nQ 272.9 102.6, 272.1 102.3\nQ 271.4 102.0, 270.2 101.6\nQ 268.7 101.2, 267.8 100.7\nQ 266.9 100.3, 266.3 99.4\nQ 265.6 98.5, 265.6 96.9\nQ 265.6 94.8, 267.1 93.5\nQ 268.5 92.2, 271.4 92.2\nQ 273.4 92.2, 275.6 93.1\nL 275.1 95.0\nQ 273.0 94.1, 271.5 94.1\nQ 269.8 94.1, 268.9 94.8\nQ 268.0 95.5, 268.0 96.7\nQ 268.0 97.6, 268.5 98.1\nQ 269.0 98.7, 269.6 99.0\nQ 270.3 99.3, 271.5 99.7\nQ 273.0 100.1, 273.9 100.6\nQ 274.9 101.1, 275.5 102.1\nQ 276.2 103.0, 276.2 104.7\nQ 276.2 107.1, 274.6 108.3\nQ 273.0 109.6, 270.4 109.6\nQ 268.9 109.6, 267.7 109.2\nQ 266.6 108.9, 265.3 108.4\nL 265.9 106.5\n' fill='#CCCC00'/>\n<path class='atom-3' d='M 278.5 92.1\nL 280.8 92.1\nL 280.8 99.3\nL 289.5 99.3\nL 289.5 92.1\nL 291.8 92.1\nL 291.8 109.1\nL 289.5 109.1\nL 289.5 101.3\nL 280.8 101.3\nL 280.8 109.1\nL 278.5 109.1\nL 278.5 92.1\n' fill='#CCCC00'/>\n<path class='atom-5' d='M 77.6 42.7\nQ 77.6 38.7, 79.6 36.4\nQ 81.6 34.1, 85.4 34.1\nQ 89.2 34.1, 91.2 36.4\nQ 93.2 38.7, 93.2 42.7\nQ 93.2 46.9, 91.2 49.2\nQ 89.1 51.6, 85.4 51.6\nQ 81.7 51.6, 79.6 49.2\nQ 77.6 46.9, 77.6 42.7\nM 85.4 49.6\nQ 88.0 49.6, 89.4 47.9\nQ 90.8 46.2, 90.8 42.7\nQ 90.8 39.4, 89.4 37.7\nQ 88.0 36.0, 85.4 36.0\nQ 82.8 36.0, 81.4 37.7\nQ 80.0 39.4, 80.0 42.7\nQ 80.0 46.2, 81.4 47.9\nQ 82.8 49.6, 85.4 49.6\n' fill='#FF0000'/>\n<path class='atom-6' d='M 27.4 141.3\nL 29.7 141.3\nL 29.7 148.5\nL 38.4 148.5\nL 38.4 141.3\nL 40.7 141.3\nL 40.7 158.3\nL 38.4 158.3\nL 38.4 150.4\nL 29.7 150.4\nL 29.7 158.3\nL 27.4 158.3\nL 27.4 141.3\n' fill='#FF0000'/>\n<path class='atom-6' d='M 44.2 149.7\nQ 44.2 145.7, 46.2 143.4\nQ 48.2 141.1, 52.0 141.1\nQ 55.7 141.1, 57.8 143.4\nQ 59.8 145.7, 59.8 149.7\nQ 59.8 153.9, 57.7 156.2\nQ 55.7 158.5, 52.0 158.5\nQ 48.2 158.5, 46.2 156.2\nQ 44.2 153.9, 44.2 149.7\nM 52.0 156.6\nQ 54.6 156.6, 56.0 154.9\nQ 57.4 153.1, 57.4 149.7\nQ 57.4 146.4, 56.0 144.7\nQ 54.6 143.0, 52.0 143.0\nQ 49.4 143.0, 48.0 144.7\nQ 46.6 146.4, 46.6 149.7\nQ 46.6 153.2, 48.0 154.9\nQ 49.4 156.6, 52.0 156.6\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 203.1,72.9 L 207.2,91.2 L 164.1,130.9 L 153.1,119.0 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 203.1,72.9 L 268.0,93.2 L 263.2,108.7 L 207.2,91.2 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='205.2' cy='82.1' rx='12.7' ry='12.7' class='atom-2'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='273.4' cy='101.2' rx='18.8' ry='12.7' class='atom-3'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 159.7,128.4 L 159.1,128.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 160.8,131.8 L 159.5,132.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 162.0,135.2 L 160.0,135.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 163.1,138.7 L 160.4,139.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 164.2,142.1 L 160.9,142.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 165.3,145.5 L 161.3,146.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 166.4,149.0 L 161.8,150.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 167.5,152.4 L 162.2,153.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 168.7,155.8 L 162.7,157.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 169.8,159.3 L 163.2,160.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 170.9,162.7 L 163.6,164.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 172.0,166.1 L 164.1,167.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 173.1,169.6 L 164.5,171.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 174.3,173.0 L 165.0,175.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 158.6,124.9 L 205.2,82.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 205.2,82.1 L 258.1,98.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-1 atom-4' d='M 158.6,124.9 L 98.2,106.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 103.4,107.7 L 97.4,80.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 97.4,80.9 L 91.4,54.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 94.1,109.8 L 88.1,83.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 88.1,83.0 L 82.1,56.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 98.2,106.1 L 79.8,122.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 79.8,122.9 L 61.5,139.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 160.9,122.8 L 158.6,124.9 L 155.6,124.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 202.8,84.2 L 205.2,82.1 L 207.8,82.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 101.2,107.0 L 98.2,106.1 L 97.3,106.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 168.7 178.2\nL 174.3 187.2\nQ 174.8 188.1, 175.7 189.7\nQ 176.6 191.3, 176.6 191.4\nL 176.6 178.2\nL 178.9 178.2\nL 178.9 195.2\nL 176.6 195.2\nL 170.6 185.4\nQ 169.9 184.2, 169.2 182.9\nQ 168.4 181.6, 168.2 181.2\nL 168.2 195.2\nL 166.0 195.2\nL 166.0 178.2\nL 168.7 178.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 182.2 178.2\nL 184.5 178.2\nL 184.5 185.5\nL 193.1 185.5\nL 193.1 178.2\nL 195.4 178.2\nL 195.4 195.2\nL 193.1 195.2\nL 193.1 187.4\nL 184.5 187.4\nL 184.5 195.2\nL 182.2 195.2\nL 182.2 178.2\n' fill='#0000FF'/>\n<path class='atom-0' d='M 198.8 194.6\nQ 199.2 193.6, 200.2 193.0\nQ 201.1 192.4, 202.5 192.4\nQ 204.2 192.4, 205.2 193.3\nQ 206.1 194.2, 206.1 195.8\nQ 206.1 197.5, 204.9 199.1\nQ 203.7 200.6, 201.1 202.5\nL 206.3 202.5\nL 206.3 203.7\nL 198.7 203.7\nL 198.7 202.7\nQ 200.8 201.2, 202.1 200.1\nQ 203.3 198.9, 203.9 198.0\nQ 204.5 197.0, 204.5 195.9\nQ 204.5 194.8, 204.0 194.2\nQ 203.4 193.6, 202.5 193.6\nQ 201.6 193.6, 201.0 194.0\nQ 200.4 194.4, 200.0 195.2\nL 198.8 194.6\n' fill='#0000FF'/>\n<path class='atom-3' d='M 260.8 106.8\nQ 261.0 106.9, 261.8 107.2\nQ 262.6 107.5, 263.5 107.8\nQ 264.3 108.0, 265.2 108.0\nQ 266.8 108.0, 267.7 107.2\nQ 268.7 106.4, 268.7 105.0\nQ 268.7 104.1, 268.2 103.5\nQ 267.7 102.9, 267.0 102.6\nQ 266.3 102.3, 265.1 102.0\nQ 263.6 101.5, 262.7 101.1\nQ 261.8 100.6, 261.1 99.7\nQ 260.5 98.8, 260.5 97.3\nQ 260.5 95.1, 262.0 93.8\nQ 263.4 92.5, 266.3 92.5\nQ 268.3 92.5, 270.5 93.4\nL 270.0 95.3\nQ 267.9 94.4, 266.4 94.4\nQ 264.7 94.4, 263.8 95.1\nQ 262.9 95.8, 262.9 97.0\nQ 262.9 97.9, 263.4 98.4\nQ 263.9 99.0, 264.5 99.3\nQ 265.2 99.6, 266.4 100.0\nQ 267.9 100.5, 268.8 100.9\nQ 269.7 101.4, 270.4 102.4\nQ 271.1 103.4, 271.1 105.0\nQ 271.1 107.4, 269.5 108.6\nQ 267.9 109.9, 265.3 109.9\nQ 263.8 109.9, 262.6 109.6\nQ 261.5 109.2, 260.2 108.7\nL 260.8 106.8\n' fill='#000000'/>\n<path class='atom-3' d='M 273.4 92.4\nL 275.7 92.4\nL 275.7 99.7\nL 284.4 99.7\nL 284.4 92.4\nL 286.7 92.4\nL 286.7 109.4\nL 284.4 109.4\nL 284.4 101.6\nL 275.7 101.6\nL 275.7 109.4\nL 273.4 109.4\nL 273.4 92.4\n' fill='#000000'/>\n<path class='atom-5' d='M 76.5 44.3\nQ 76.5 40.2, 78.5 38.0\nQ 80.5 35.7, 84.3 35.7\nQ 88.1 35.7, 90.1 38.0\nQ 92.1 40.2, 92.1 44.3\nQ 92.1 48.5, 90.1 50.8\nQ 88.0 53.1, 84.3 53.1\nQ 80.6 53.1, 78.5 50.8\nQ 76.5 48.5, 76.5 44.3\nM 84.3 51.2\nQ 86.9 51.2, 88.3 49.5\nQ 89.7 47.7, 89.7 44.3\nQ 89.7 41.0, 88.3 39.3\nQ 86.9 37.6, 84.3 37.6\nQ 81.7 37.6, 80.3 39.3\nQ 78.9 41.0, 78.9 44.3\nQ 78.9 47.8, 80.3 49.5\nQ 81.7 51.2, 84.3 51.2\n' fill='#FF0000'/>\n<path class='atom-6' d='M 27.0 140.5\nL 29.3 140.5\nL 29.3 147.8\nL 38.0 147.8\nL 38.0 140.5\nL 40.3 140.5\nL 40.3 157.5\nL 38.0 157.5\nL 38.0 149.7\nL 29.3 149.7\nL 29.3 157.5\nL 27.0 157.5\nL 27.0 140.5\n' fill='#FF0000'/>\n<path class='atom-6' d='M 43.8 149.0\nQ 43.8 144.9, 45.8 142.6\nQ 47.8 140.4, 51.6 140.4\nQ 55.4 140.4, 57.4 142.6\nQ 59.4 144.9, 59.4 149.0\nQ 59.4 153.1, 57.4 155.5\nQ 55.3 157.8, 51.6 157.8\nQ 47.9 157.8, 45.8 155.5\nQ 43.8 153.1, 43.8 149.0\nM 51.6 155.9\nQ 54.2 155.9, 55.6 154.2\nQ 57.0 152.4, 57.0 149.0\nQ 57.0 145.7, 55.6 144.0\nQ 54.2 142.3, 51.6 142.3\nQ 49.0 142.3, 47.6 144.0\nQ 46.2 145.6, 46.2 149.0\nQ 46.2 152.4, 47.6 154.2\nQ 49.0 155.9, 51.6 155.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -0.4146,
          "y": 0.3825,
          "z": 1.5009,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.0551,
          "y": -0.3485,
          "z": 0.2529,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.9098,
          "y": 0.1037,
          "z": -0.9386,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "S",
          "x": -2.6876,
          "y": -0.194,
          "z": -0.6649,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 1.4217,
          "y": -0.1138,
          "z": -0.074,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 5,
          "sym": "O",
          "x": 2.1788,
          "y": 0.6476,
          "z": 0.5094,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 6,
          "sym": "O",
          "x": 1.8683,
          "y": -0.8668,
          "z": -1.0973,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "H",
          "x": 0.2028,
          "y": 0.0532,
          "z": 2.247,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "H",
          "x": -0.1513,
          "y": 1.3645,
          "z": 1.3814,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -0.1843,
          "y": -1.4202,
          "z": 0.4448,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -0.62,
          "y": -0.4239,
          "z": -1.8534,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.7688,
          "y": 1.1742,
          "z": -1.1279,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -2.699,
          "y": 0.2782,
          "z": 0.5941,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 2.8191,
          "y": -0.6368,
          "z": -1.1744,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "DOUBLE"
        },
        {
          "source": 4,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 13,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "asn",
    "nameEn": "Asparagine",
    "nameZh": "天門冬醯胺",
    "code3": "Asn",
    "code1": "N",
    "category": "極性不帶電側鏈",
    "categoryEn": "Polar, uncharged R groups",
    "categoryKey": "polar_uncharged",
    "categoryColor": "#06b6d4",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "N[C@@H](CC(=O)N)C(=O)O",
    "formula": "C4H8N2O3",
    "mw": 132.12,
    "pI": 5.41,
    "pK1": 2.02,
    "pK2": 8.8,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-CO-NH2",
    "sideChainGroup": "醯胺基 (Amide group)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "N 代表 asparagiNe（因為 A 已給了 Ala，字尾發音為 N）。最初從天門冬（蘆筍）幼苗中分離出來。",
    "mnemonicFormula": "天門冬胺酸 (Asp) 的側鏈羧基與氨結合形成醯胺。",
    "examNotes": [
      "⭐【生理 pH 下不帶電】：側鏈為醯胺（-CO-NH2），醯胺氮與羰基共振，在生理 pH 下不會質子化，因此屬於「極性不帶電」！",
      "⭐【N-醣基化位點 (N-linked Glycosylation)】：真核內質網與高基氏體中，寡醣鏈共價連接於特定共有序列（Asn-X-Ser/Thr，X≠Pro）的 Asn 醯胺氮上！",
      "⭐【白血病治療靶標】：某些白血病細胞無法自行合成 Asn，臨床使用「左旋天門冬醯胺酶 (L-Asparaginase)」降解血液中 Asn，餓死癌細胞！"
    ],
    "functions": "蛋白質 N-醣基化修飾位點、體內氮素儲存與運載、神經發育。",
    "tags": [
      "極性不帶電",
      "醯胺側鏈",
      "N-醣基化位點",
      "抗白血病靶標"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 136.6,128.6 L 135.9,128.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 137.6,132.2 L 136.2,132.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 138.6,135.8 L 136.5,136.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 139.6,139.5 L 136.8,139.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 140.6,143.1 L 137.1,143.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 141.6,146.7 L 137.4,147.4' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 142.6,150.3 L 137.7,151.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.6,153.9 L 138.0,154.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.5,157.5 L 138.3,158.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.5,161.2 L 138.6,162.4' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.5,164.8 L 138.8,166.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 135.6,125.0 L 175.5,91.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 175.5,91.7 L 224.4,109.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 220.1,108.0 L 224.0,130.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 224.0,130.1 L 227.9,152.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 227.8,106.6 L 231.7,128.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 231.7,128.8 L 235.5,150.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 224.4,109.5 L 240.7,95.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 240.7,95.9 L 257.0,82.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 135.6,125.0 L 86.8,107.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 91.0,108.7 L 87.2,86.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 87.2,86.6 L 83.4,64.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 83.4,110.0 L 79.5,88.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 79.5,88.0 L 75.7,65.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 86.8,107.1 L 71.1,120.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 71.1,120.3 L 55.4,133.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 137.6,123.3 L 135.6,125.0 L 133.2,124.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 173.5,93.3 L 175.5,91.7 L 178.0,92.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 221.9,108.6 L 224.4,109.5 L 225.2,108.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 89.2,108.0 L 86.8,107.1 L 86.0,107.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 141.3 168.9\nL 146.1 176.7\nQ 146.6 177.4, 147.4 178.8\nQ 148.2 180.2, 148.2 180.3\nL 148.2 168.9\nL 150.2 168.9\nL 150.2 183.6\nL 148.1 183.6\nL 143.0 175.1\nQ 142.4 174.1, 141.7 172.9\nQ 141.1 171.8, 140.9 171.4\nL 140.9 183.6\nL 139.0 183.6\nL 139.0 168.9\nL 141.3 168.9\n' fill='#0000FF'/>\n<path class='atom-0' d='M 153.0 168.9\nL 155.0 168.9\nL 155.0 175.1\nL 162.5 175.1\nL 162.5 168.9\nL 164.5 168.9\nL 164.5 183.6\nL 162.5 183.6\nL 162.5 176.8\nL 155.0 176.8\nL 155.0 183.6\nL 153.0 183.6\nL 153.0 168.9\n' fill='#0000FF'/>\n<path class='atom-0' d='M 167.4 183.1\nQ 167.7 182.2, 168.6 181.7\nQ 169.4 181.1, 170.6 181.1\nQ 172.1 181.1, 172.9 181.9\nQ 173.7 182.7, 173.7 184.1\nQ 173.7 185.6, 172.7 186.9\nQ 171.6 188.3, 169.4 189.9\nL 173.9 189.9\nL 173.9 191.0\nL 167.3 191.0\nL 167.3 190.0\nQ 169.2 188.7, 170.2 187.8\nQ 171.3 186.8, 171.8 186.0\nQ 172.4 185.1, 172.4 184.2\nQ 172.4 183.3, 171.9 182.7\nQ 171.4 182.2, 170.6 182.2\nQ 169.8 182.2, 169.3 182.5\nQ 168.8 182.9, 168.4 183.6\nL 167.4 183.1\n' fill='#0000FF'/>\n<path class='atom-4' d='M 226.5 160.8\nQ 226.5 157.3, 228.3 155.3\nQ 230.0 153.3, 233.3 153.3\nQ 236.6 153.3, 238.3 155.3\nQ 240.1 157.3, 240.1 160.8\nQ 240.1 164.4, 238.3 166.4\nQ 236.5 168.4, 233.3 168.4\nQ 230.1 168.4, 228.3 166.4\nQ 226.5 164.4, 226.5 160.8\nM 233.3 166.8\nQ 235.5 166.8, 236.8 165.3\nQ 238.0 163.8, 238.0 160.8\nQ 238.0 157.9, 236.8 156.5\nQ 235.5 155.0, 233.3 155.0\nQ 231.1 155.0, 229.8 156.4\nQ 228.6 157.9, 228.6 160.8\nQ 228.6 163.8, 229.8 165.3\nQ 231.1 166.8, 233.3 166.8\n' fill='#FF0000'/>\n<path class='atom-5' d='M 261.0 68.8\nL 265.8 76.6\nQ 266.3 77.4, 267.1 78.8\nQ 267.9 80.2, 267.9 80.3\nL 267.9 68.8\nL 269.9 68.8\nL 269.9 83.6\nL 267.8 83.6\nL 262.7 75.0\nQ 262.1 74.0, 261.4 72.9\nQ 260.8 71.7, 260.6 71.4\nL 260.6 83.6\nL 258.7 83.6\nL 258.7 68.8\nL 261.0 68.8\n' fill='#0000FF'/>\n<path class='atom-5' d='M 272.7 68.8\nL 274.7 68.8\nL 274.7 75.1\nL 282.2 75.1\nL 282.2 68.8\nL 284.2 68.8\nL 284.2 83.6\nL 282.2 83.6\nL 282.2 76.8\nL 274.7 76.8\nL 274.7 83.6\nL 272.7 83.6\nL 272.7 68.8\n' fill='#0000FF'/>\n<path class='atom-5' d='M 287.1 83.0\nQ 287.4 82.1, 288.3 81.6\nQ 289.1 81.1, 290.3 81.1\nQ 291.8 81.1, 292.6 81.9\nQ 293.4 82.7, 293.4 84.1\nQ 293.4 85.5, 292.4 86.9\nQ 291.3 88.2, 289.1 89.8\nL 293.6 89.8\nL 293.6 90.9\nL 287.1 90.9\nL 287.1 90.0\nQ 288.9 88.7, 289.9 87.7\nQ 291.0 86.8, 291.5 85.9\nQ 292.1 85.1, 292.1 84.2\nQ 292.1 83.2, 291.6 82.7\nQ 291.1 82.2, 290.3 82.2\nQ 289.5 82.2, 289.0 82.5\nQ 288.5 82.8, 288.1 83.5\nL 287.1 83.0\n' fill='#0000FF'/>\n<path class='atom-7' d='M 71.1 55.9\nQ 71.1 52.4, 72.9 50.4\nQ 74.6 48.4, 77.9 48.4\nQ 81.1 48.4, 82.9 50.4\nQ 84.6 52.4, 84.6 55.9\nQ 84.6 59.5, 82.9 61.5\nQ 81.1 63.6, 77.9 63.6\nQ 74.6 63.6, 72.9 61.5\nQ 71.1 59.5, 71.1 55.9\nM 77.9 61.9\nQ 80.1 61.9, 81.3 60.4\nQ 82.6 58.9, 82.6 55.9\nQ 82.6 53.0, 81.3 51.6\nQ 80.1 50.1, 77.9 50.1\nQ 75.6 50.1, 74.4 51.6\nQ 73.2 53.0, 73.2 55.9\nQ 73.2 58.9, 74.4 60.4\nQ 75.6 61.9, 77.9 61.9\n' fill='#FF0000'/>\n<path class='atom-8' d='M 25.6 133.2\nL 27.6 133.2\nL 27.6 139.4\nL 35.1 139.4\nL 35.1 133.2\nL 37.1 133.2\nL 37.1 147.9\nL 35.1 147.9\nL 35.1 141.1\nL 27.6 141.1\nL 27.6 147.9\nL 25.6 147.9\nL 25.6 133.2\n' fill='#FF0000'/>\n<path class='atom-8' d='M 40.1 140.5\nQ 40.1 137.0, 41.9 135.0\nQ 43.6 133.0, 46.9 133.0\nQ 50.2 133.0, 51.9 135.0\nQ 53.7 137.0, 53.7 140.5\nQ 53.7 144.1, 51.9 146.1\nQ 50.1 148.1, 46.9 148.1\nQ 43.7 148.1, 41.9 146.1\nQ 40.1 144.1, 40.1 140.5\nM 46.9 146.5\nQ 49.2 146.5, 50.4 145.0\nQ 51.6 143.5, 51.6 140.5\nQ 51.6 137.6, 50.4 136.2\nQ 49.2 134.7, 46.9 134.7\nQ 44.7 134.7, 43.4 136.1\nQ 42.2 137.6, 42.2 140.5\nQ 42.2 143.5, 43.4 145.0\nQ 44.7 146.5, 46.9 146.5\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 170.3,85.0 L 172.9,99.8 L 136.9,129.8 L 128.6,119.9 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 170.3,85.0 L 217.9,102.4 L 219.1,109.8 L 213.4,114.6 L 172.9,99.8 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 219.1,109.8 L 226.2,112.4 L 234.2,158.6 L 221.5,160.8 L 213.4,114.6 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-3 atom-5' d='M 253.8,72.4 L 262.2,82.3 L 226.2,112.4 L 219.1,109.8 L 217.9,102.4 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='171.6' cy='92.4' rx='10.1' ry='10.1' class='atom-2'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='219.1' cy='109.8' rx='10.1' ry='10.1' class='atom-3'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='227.8' cy='159.8' rx='10.1' ry='10.4' class='atom-4'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='269.6' cy='80.9' rx='24.0' ry='15.2' class='atom-5'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 133.7,128.4 L 133.0,128.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 134.7,131.9 L 133.3,132.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 135.6,135.4 L 133.6,135.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 136.6,138.9 L 133.9,139.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 137.6,142.5 L 134.2,143.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 138.5,146.0 L 134.4,146.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 139.5,149.5 L 134.7,150.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 140.5,153.0 L 135.0,154.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 141.4,156.5 L 135.3,157.6' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 142.4,160.1 L 135.6,161.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.4,163.6 L 135.9,164.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 132.7,124.9 L 171.6,92.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 171.6,92.4 L 219.1,109.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 215.0,108.3 L 222.5,151.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 222.5,107.0 L 230.0,150.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 219.1,109.8 L 250.9,83.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 132.7,124.9 L 85.2,107.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 89.3,109.0 L 85.6,87.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 85.6,87.5 L 81.8,66.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 81.8,110.3 L 78.1,88.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 78.1,88.8 L 74.4,67.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 85.2,107.4 L 69.9,120.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 69.9,120.2 L 54.6,133.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 134.7,123.2 L 132.7,124.9 L 130.4,124.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 169.7,94.0 L 171.6,92.4 L 174.0,93.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 216.8,108.9 L 219.1,109.8 L 220.7,108.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 87.6,108.3 L 85.2,107.4 L 84.4,108.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 138.3 167.6\nL 143.0 175.2\nQ 143.4 175.9, 144.2 177.3\nQ 144.9 178.6, 145.0 178.7\nL 145.0 167.6\nL 146.9 167.6\nL 146.9 181.9\nL 144.9 181.9\nL 139.9 173.6\nQ 139.3 172.6, 138.7 171.5\nQ 138.0 170.4, 137.9 170.1\nL 137.9 181.9\nL 136.0 181.9\nL 136.0 167.6\nL 138.3 167.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 149.6 167.6\nL 151.6 167.6\nL 151.6 173.7\nL 158.9 173.7\nL 158.9 167.6\nL 160.8 167.6\nL 160.8 181.9\nL 158.9 181.9\nL 158.9 175.3\nL 151.6 175.3\nL 151.6 181.9\nL 149.6 181.9\nL 149.6 167.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 163.6 181.4\nQ 164.0 180.5, 164.8 180.0\nQ 165.7 179.5, 166.8 179.5\nQ 168.2 179.5, 169.0 180.3\nQ 169.8 181.1, 169.8 182.4\nQ 169.8 183.8, 168.8 185.2\nQ 167.8 186.5, 165.6 188.0\nL 170.0 188.0\nL 170.0 189.1\nL 163.6 189.1\nL 163.6 188.2\nQ 165.4 186.9, 166.4 186.0\nQ 167.5 185.1, 168.0 184.2\nQ 168.5 183.4, 168.5 182.5\nQ 168.5 181.6, 168.0 181.1\nQ 167.6 180.6, 166.8 180.6\nQ 166.0 180.6, 165.5 180.9\nQ 165.0 181.2, 164.7 181.9\nL 163.6 181.4\n' fill='#0000FF'/>\n<path class='atom-4' d='M 221.3 159.7\nQ 221.3 156.3, 223.0 154.4\nQ 224.7 152.4, 227.8 152.4\nQ 231.0 152.4, 232.7 154.4\nQ 234.4 156.3, 234.4 159.7\nQ 234.4 163.2, 232.7 165.2\nQ 231.0 167.2, 227.8 167.2\nQ 224.7 167.2, 223.0 165.2\nQ 221.3 163.2, 221.3 159.7\nM 227.8 165.5\nQ 230.0 165.5, 231.2 164.1\nQ 232.4 162.6, 232.4 159.7\nQ 232.4 156.9, 231.2 155.5\nQ 230.0 154.1, 227.8 154.1\nQ 225.7 154.1, 224.5 155.5\nQ 223.3 156.9, 223.3 159.7\nQ 223.3 162.6, 224.5 164.1\nQ 225.7 165.5, 227.8 165.5\n' fill='#000000'/>\n<path class='atom-5' d='M 254.8 70.2\nL 259.5 77.8\nQ 260.0 78.5, 260.7 79.9\nQ 261.5 81.2, 261.5 81.3\nL 261.5 70.2\nL 263.4 70.2\nL 263.4 84.5\nL 261.5 84.5\nL 256.4 76.2\nQ 255.8 75.2, 255.2 74.1\nQ 254.6 73.0, 254.4 72.7\nL 254.4 84.5\nL 252.6 84.5\nL 252.6 70.2\nL 254.8 70.2\n' fill='#000000'/>\n<path class='atom-5' d='M 266.2 70.2\nL 268.1 70.2\nL 268.1 76.3\nL 275.5 76.3\nL 275.5 70.2\nL 277.4 70.2\nL 277.4 84.5\nL 275.5 84.5\nL 275.5 77.9\nL 268.1 77.9\nL 268.1 84.5\nL 266.2 84.5\nL 266.2 70.2\n' fill='#000000'/>\n<path class='atom-5' d='M 280.2 84.0\nQ 280.6 83.1, 281.4 82.6\nQ 282.2 82.1, 283.4 82.1\nQ 284.8 82.1, 285.6 82.9\nQ 286.4 83.7, 286.4 85.0\nQ 286.4 86.4, 285.4 87.7\nQ 284.3 89.1, 282.2 90.6\nL 286.6 90.6\nL 286.6 91.7\nL 280.2 91.7\nL 280.2 90.8\nQ 281.9 89.5, 283.0 88.6\nQ 284.0 87.6, 284.6 86.8\nQ 285.1 86.0, 285.1 85.1\nQ 285.1 84.2, 284.6 83.7\nQ 284.2 83.2, 283.4 83.2\nQ 282.6 83.2, 282.1 83.5\nQ 281.6 83.8, 281.2 84.5\nL 280.2 84.0\n' fill='#000000'/>\n<path class='atom-7' d='M 69.9 57.6\nQ 69.9 54.2, 71.6 52.2\nQ 73.3 50.3, 76.5 50.3\nQ 79.7 50.3, 81.4 52.2\nQ 83.1 54.2, 83.1 57.6\nQ 83.1 61.1, 81.4 63.1\nQ 79.6 65.0, 76.5 65.0\nQ 73.3 65.0, 71.6 63.1\nQ 69.9 61.1, 69.9 57.6\nM 76.5 63.4\nQ 78.7 63.4, 79.9 62.0\nQ 81.1 60.5, 81.1 57.6\nQ 81.1 54.8, 79.9 53.4\nQ 78.7 51.9, 76.5 51.9\nQ 74.3 51.9, 73.1 53.4\nQ 71.9 54.8, 71.9 57.6\nQ 71.9 60.5, 73.1 62.0\nQ 74.3 63.4, 76.5 63.4\n' fill='#FF0000'/>\n<path class='atom-8' d='M 25.6 132.8\nL 27.5 132.8\nL 27.5 138.9\nL 34.9 138.9\nL 34.9 132.8\nL 36.8 132.8\nL 36.8 147.2\nL 34.9 147.2\nL 34.9 140.5\nL 27.5 140.5\nL 27.5 147.2\nL 25.6 147.2\nL 25.6 132.8\n' fill='#FF0000'/>\n<path class='atom-8' d='M 39.8 140.0\nQ 39.8 136.5, 41.5 134.6\nQ 43.2 132.7, 46.3 132.7\nQ 49.5 132.7, 51.2 134.6\nQ 52.9 136.5, 52.9 140.0\nQ 52.9 143.4, 51.2 145.4\nQ 49.5 147.4, 46.3 147.4\nQ 43.2 147.4, 41.5 145.4\nQ 39.8 143.5, 39.8 140.0\nM 46.3 145.8\nQ 48.5 145.8, 49.7 144.3\nQ 50.9 142.8, 50.9 140.0\nQ 50.9 137.1, 49.7 135.7\nQ 48.5 134.3, 46.3 134.3\nQ 44.2 134.3, 43.0 135.7\nQ 41.8 137.1, 41.8 140.0\nQ 41.8 142.9, 43.0 144.3\nQ 44.2 145.8, 46.3 145.8\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -1.8399,
          "y": -1.4005,
          "z": 0.0969,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.774,
          "y": -0.3768,
          "z": 0.2654,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.5671,
          "y": -0.9541,
          "z": -0.1862,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 1.6976,
          "y": -0.4559,
          "z": 0.6853,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "O",
          "x": 2.2239,
          "y": -1.1325,
          "z": 1.5611,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "N",
          "x": 2.1251,
          "y": 0.8137,
          "z": 0.4404,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": -1.155,
          "y": 0.8589,
          "z": -0.5659,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 7,
          "sym": "O",
          "x": -2.1927,
          "y": 1.0165,
          "z": -1.1921,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "O",
          "x": -0.2389,
          "y": 1.8489,
          "z": -0.5375,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -2.7361,
          "y": -0.9724,
          "z": 0.3433,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -1.934,
          "y": -1.6195,
          "z": -0.8974,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.7618,
          "y": -0.0802,
          "z": 1.3201,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": 0.5775,
          "y": -2.0488,
          "z": -0.1011,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 0.7887,
          "y": -0.7192,
          "z": -1.2343,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 2.809,
          "y": 1.1835,
          "z": 1.0887,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": 1.5104,
          "y": 1.4826,
          "z": -0.0148,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -0.6669,
          "y": 2.5559,
          "z": -1.0719,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "DOUBLE"
        },
        {
          "source": 3,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "DOUBLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 16,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "gln",
    "nameEn": "Glutamine",
    "nameZh": "麩醯胺酸",
    "code3": "Gln",
    "code1": "Q",
    "category": "極性不帶電側鏈",
    "categoryEn": "Polar, uncharged R groups",
    "categoryKey": "polar_uncharged",
    "categoryColor": "#06b6d4",
    "essential": false,
    "essentialType": "條件必需 / 非必需",
    "smiles": "N[C@@H](CCC(=O)N)C(=O)O",
    "formula": "C5H10N2O3",
    "mw": 146.15,
    "pI": 5.65,
    "pK1": 2.17,
    "pK2": 9.13,
    "pKR": null,
    "netCharge74": 0,
    "sideChainFormula": "-CH2-CH2-CO-NH2",
    "sideChainGroup": "醯胺基 (Amide group)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "Q 代表 Glutamine（發音可聯想為 Q-tamine）。",
    "mnemonicFormula": "比 Asn 多一個亞甲基（-CH2-），側鏈共有 2 個 CH2 再連醯胺基。",
    "examNotes": [
      "⭐【人體血液中最豐富的自由胺基酸】：血漿中濃度最高（約 0.6 mM），作為各周邊組織向肝臟/腎臟運送氨（NH3）的無毒無害安全載體！",
      "⭐【腎臟排酸保鹼重要機制】：在近端腎小管被麩醯胺酸酶水解釋放 NH4+ 排入尿液，同時生成 HCO3- 回收血液維持酸鹼平衡！",
      "⭐【核苷酸合成氮源】：嘌呤與嘧啶生物合成中多個氮原子的直接供體。"
    ],
    "functions": "體內主要無毒氨轉運載體、核苷酸合成氮源、腸道黏膜上皮細胞主要能量受質。",
    "tags": [
      "極性不帶電",
      "血漿濃度最高",
      "無毒運氨",
      "腎臟酸鹼調節"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 200.7,128.5 L 203.2,145.7 L 200.0,145.9 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 199.2,163.3 L 205.8,162.9 L 203.2,145.7 L 200.0,145.9 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 200.7,128.5 L 161.8,108.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 161.8,108.6 L 125.1,132.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 125.1,132.4 L 86.2,112.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 89.5,114.3 L 88.6,95.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 88.6,95.4 L 87.6,76.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 83.0,114.6 L 82.0,95.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 82.0,95.8 L 81.1,77.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 86.2,112.5 L 70.9,122.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 70.9,122.4 L 55.6,132.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-1 atom-7' d='M 200.7,128.5 L 237.4,104.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 240.8,106.5 L 239.8,87.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 239.8,87.7 L 238.8,68.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 234.2,106.8 L 233.2,88.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 233.2,88.0 L 232.3,69.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 237.4,104.8 L 253.3,112.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 253.3,112.9 L 269.2,121.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 198.8,127.5 L 200.7,128.5 L 202.5,127.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 163.7,109.6 L 161.8,108.6 L 159.9,109.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 126.9,131.2 L 125.1,132.4 L 123.1,131.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 88.1,113.5 L 86.2,112.5 L 85.4,113.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 235.5,105.9 L 237.4,104.8 L 238.2,105.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 200.2 166.0\nL 204.3 172.5\nQ 204.7 173.2, 205.3 174.4\nQ 206.0 175.5, 206.0 175.6\nL 206.0 166.0\nL 207.6 166.0\nL 207.6 178.4\nL 205.9 178.4\nL 201.6 171.2\nQ 201.1 170.4, 200.5 169.4\nQ 200.0 168.4, 199.9 168.1\nL 199.9 178.4\nL 198.3 178.4\nL 198.3 166.0\nL 200.2 166.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 210.0 166.0\nL 211.7 166.0\nL 211.7 171.3\nL 218.0 171.3\nL 218.0 166.0\nL 219.7 166.0\nL 219.7 178.4\nL 218.0 178.4\nL 218.0 172.6\nL 211.7 172.6\nL 211.7 178.4\nL 210.0 178.4\nL 210.0 166.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 222.1 177.9\nQ 222.4 177.2, 223.1 176.7\nQ 223.8 176.3, 224.8 176.3\nQ 226.1 176.3, 226.8 177.0\nQ 227.5 177.6, 227.5 178.8\nQ 227.5 180.0, 226.6 181.2\nQ 225.7 182.3, 223.8 183.6\nL 227.6 183.6\nL 227.6 184.6\nL 222.1 184.6\nL 222.1 183.8\nQ 223.6 182.7, 224.5 181.9\nQ 225.4 181.1, 225.9 180.4\nQ 226.3 179.6, 226.3 178.9\nQ 226.3 178.1, 225.9 177.7\nQ 225.5 177.2, 224.8 177.2\nQ 224.2 177.2, 223.7 177.5\nQ 223.3 177.7, 223.0 178.3\nL 222.1 177.9\n' fill='#0000FF'/>\n<path class='atom-5' d='M 78.2 68.9\nQ 78.2 66.0, 79.7 64.3\nQ 81.2 62.6, 83.9 62.6\nQ 86.7 62.6, 88.1 64.3\nQ 89.6 66.0, 89.6 68.9\nQ 89.6 71.9, 88.1 73.6\nQ 86.6 75.3, 83.9 75.3\nQ 81.2 75.3, 79.7 73.6\nQ 78.2 71.9, 78.2 68.9\nM 83.9 73.9\nQ 85.8 73.9, 86.8 72.7\nQ 87.9 71.4, 87.9 68.9\nQ 87.9 66.5, 86.8 65.3\nQ 85.8 64.0, 83.9 64.0\nQ 82.0 64.0, 81.0 65.3\nQ 80.0 66.5, 80.0 68.9\nQ 80.0 71.4, 81.0 72.7\nQ 82.0 73.9, 83.9 73.9\n' fill='#FF0000'/>\n<path class='atom-6' d='M 25.6 130.1\nL 27.3 130.1\nL 27.3 135.4\nL 33.6 135.4\nL 33.6 130.1\nL 35.3 130.1\nL 35.3 142.5\nL 33.6 142.5\nL 33.6 136.8\nL 27.3 136.8\nL 27.3 142.5\nL 25.6 142.5\nL 25.6 130.1\n' fill='#0000FF'/>\n<path class='atom-6' d='M 37.7 142.1\nQ 38.0 141.3, 38.7 140.9\nQ 39.4 140.4, 40.4 140.4\nQ 41.7 140.4, 42.4 141.1\nQ 43.1 141.8, 43.1 143.0\nQ 43.1 144.2, 42.2 145.3\nQ 41.3 146.4, 39.4 147.8\nL 43.2 147.8\nL 43.2 148.7\nL 37.7 148.7\nL 37.7 147.9\nQ 39.2 146.8, 40.1 146.0\nQ 41.0 145.2, 41.5 144.5\nQ 41.9 143.8, 41.9 143.0\nQ 41.9 142.2, 41.5 141.8\nQ 41.1 141.3, 40.4 141.3\nQ 39.8 141.3, 39.3 141.6\nQ 38.9 141.9, 38.6 142.5\nL 37.7 142.1\n' fill='#0000FF'/>\n<path class='atom-6' d='M 46.8 130.1\nL 50.8 136.7\nQ 51.2 137.3, 51.9 138.5\nQ 52.5 139.7, 52.5 139.7\nL 52.5 130.1\nL 54.2 130.1\nL 54.2 142.5\nL 52.5 142.5\nL 48.1 135.3\nQ 47.6 134.5, 47.1 133.5\nQ 46.6 132.6, 46.4 132.3\nL 46.4 142.5\nL 44.8 142.5\nL 44.8 130.1\nL 46.8 130.1\n' fill='#0000FF'/>\n<path class='atom-8' d='M 229.5 61.1\nQ 229.5 58.2, 230.9 56.5\nQ 232.4 54.8, 235.1 54.8\nQ 237.9 54.8, 239.3 56.5\nQ 240.8 58.2, 240.8 61.1\nQ 240.8 64.1, 239.3 65.9\nQ 237.8 67.6, 235.1 67.6\nQ 232.4 67.6, 230.9 65.9\nQ 229.5 64.2, 229.5 61.1\nM 235.1 66.2\nQ 237.0 66.2, 238.0 64.9\nQ 239.1 63.6, 239.1 61.1\nQ 239.1 58.7, 238.0 57.5\nQ 237.0 56.2, 235.1 56.2\nQ 233.2 56.2, 232.2 57.5\nQ 231.2 58.7, 231.2 61.1\nQ 231.2 63.6, 232.2 64.9\nQ 233.2 66.2, 235.1 66.2\n' fill='#FF0000'/>\n<path class='atom-9' d='M 270.6 124.7\nQ 270.6 121.7, 272.1 120.0\nQ 273.6 118.4, 276.3 118.4\nQ 279.1 118.4, 280.5 120.0\nQ 282.0 121.7, 282.0 124.7\nQ 282.0 127.7, 280.5 129.4\nQ 279.0 131.1, 276.3 131.1\nQ 273.6 131.1, 272.1 129.4\nQ 270.6 127.7, 270.6 124.7\nM 276.3 129.7\nQ 278.2 129.7, 279.2 128.4\nQ 280.2 127.2, 280.2 124.7\nQ 280.2 122.2, 279.2 121.0\nQ 278.2 119.8, 276.3 119.8\nQ 274.4 119.8, 273.4 121.0\nQ 272.4 122.2, 272.4 124.7\nQ 272.4 127.2, 273.4 128.4\nQ 274.4 129.7, 276.3 129.7\n' fill='#FF0000'/>\n<path class='atom-9' d='M 283.9 118.5\nL 285.6 118.5\nL 285.6 123.8\nL 291.9 123.8\nL 291.9 118.5\nL 293.6 118.5\nL 293.6 130.9\nL 291.9 130.9\nL 291.9 125.2\nL 285.6 125.2\nL 285.6 130.9\nL 283.9 130.9\nL 283.9 118.5\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 164.3,102.6 L 205.2,123.5 L 200.2,133.2 L 164.9,115.2 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 164.3,102.6 L 164.9,115.2 L 129.1,138.5 L 128.4,125.8 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 96.0,109.3 L 128.4,125.8 L 129.1,138.5 L 91.0,119.0 L 90.7,112.7 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 93.9,69.7 L 96.0,109.3 L 90.7,112.7 L 85.0,109.8 L 83.0,70.3 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-4 atom-6' d='M 85.0,109.8 L 90.7,112.7 L 91.0,119.0 L 57.7,140.5 L 51.8,131.4 Z' style='fill:#06B6D4;fill-rule:evenodd;fill-opacity:1;stroke:#06B6D4;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='164.6' cy='108.9' rx='8.6' ry='8.6' class='atom-2'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='128.7' cy='132.1' rx='8.6' ry='8.6' class='atom-3'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='90.7' cy='112.7' rx='8.6' ry='8.6' class='atom-4'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='88.5' cy='70.1' rx='8.6' ry='8.8' class='atom-5'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='45.4' cy='139.0' rx='19.8' ry='12.8' class='atom-6'  style='fill:#06B6D4;fill-rule:evenodd;stroke:#06B6D4;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 202.7,128.3 L 205.2,145.2 L 202.0,145.3 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 201.2,162.3 L 207.7,162.0 L 205.2,145.2 L 202.0,145.3 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 202.7,128.3 L 164.6,108.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 164.6,108.9 L 128.7,132.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 128.7,132.1 L 90.7,112.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 94.0,114.4 L 92.1,77.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 87.5,114.7 L 85.6,77.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 90.7,112.7 L 60.8,132.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-1 atom-7' d='M 202.7,128.3 L 238.6,105.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 241.9,106.8 L 240.9,88.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 240.9,88.3 L 240.0,69.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 235.5,107.1 L 234.5,88.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 234.5,88.7 L 233.6,70.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 238.6,105.1 L 254.2,113.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 254.2,113.0 L 269.7,121.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 200.8,127.4 L 202.7,128.3 L 204.5,127.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 166.5,109.9 L 164.6,108.9 L 162.8,110.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 130.5,131.0 L 128.7,132.1 L 126.8,131.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 92.6,113.7 L 90.7,112.7 L 89.2,113.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 236.8,106.2 L 238.6,105.1 L 239.4,105.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 202.2 165.0\nL 206.2 171.4\nQ 206.6 172.0, 207.2 173.2\nQ 207.9 174.3, 207.9 174.4\nL 207.9 165.0\nL 209.5 165.0\nL 209.5 177.1\nL 207.8 177.1\nL 203.6 170.1\nQ 203.1 169.3, 202.6 168.3\nQ 202.0 167.4, 201.9 167.1\nL 201.9 177.1\nL 200.3 177.1\nL 200.3 165.0\nL 202.2 165.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 211.8 165.0\nL 213.5 165.0\nL 213.5 170.1\nL 219.6 170.1\nL 219.6 165.0\nL 221.3 165.0\nL 221.3 177.1\nL 219.6 177.1\nL 219.6 171.5\nL 213.5 171.5\nL 213.5 177.1\nL 211.8 177.1\nL 211.8 165.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 223.7 176.7\nQ 224.0 175.9, 224.7 175.5\nQ 225.4 175.1, 226.3 175.1\nQ 227.5 175.1, 228.2 175.7\nQ 228.9 176.4, 228.9 177.5\nQ 228.9 178.7, 228.0 179.8\nQ 227.1 180.9, 225.3 182.3\nL 229.0 182.3\nL 229.0 183.2\nL 223.6 183.2\nL 223.6 182.4\nQ 225.1 181.3, 226.0 180.5\nQ 226.9 179.8, 227.3 179.0\nQ 227.8 178.3, 227.8 177.6\nQ 227.8 176.8, 227.4 176.4\nQ 227.0 176.0, 226.3 176.0\nQ 225.7 176.0, 225.3 176.2\nQ 224.8 176.5, 224.5 177.1\nL 223.7 176.7\n' fill='#0000FF'/>\n<path class='atom-5' d='M 82.9 70.0\nQ 82.9 67.1, 84.3 65.5\nQ 85.8 63.9, 88.5 63.9\nQ 91.1 63.9, 92.6 65.5\nQ 94.0 67.1, 94.0 70.0\nQ 94.0 73.0, 92.6 74.6\nQ 91.1 76.3, 88.5 76.3\nQ 85.8 76.3, 84.3 74.6\nQ 82.9 73.0, 82.9 70.0\nM 88.5 74.9\nQ 90.3 74.9, 91.3 73.7\nQ 92.3 72.4, 92.3 70.0\nQ 92.3 67.6, 91.3 66.4\nQ 90.3 65.2, 88.5 65.2\nQ 86.6 65.2, 85.6 66.4\nQ 84.6 67.6, 84.6 70.0\nQ 84.6 72.5, 85.6 73.7\nQ 86.6 74.9, 88.5 74.9\n' fill='#000000'/>\n<path class='atom-6' d='M 31.4 129.9\nL 33.0 129.9\nL 33.0 135.0\nL 39.2 135.0\nL 39.2 129.9\nL 40.9 129.9\nL 40.9 142.0\nL 39.2 142.0\nL 39.2 136.4\nL 33.0 136.4\nL 33.0 142.0\nL 31.4 142.0\nL 31.4 129.9\n' fill='#000000'/>\n<path class='atom-6' d='M 43.2 141.6\nQ 43.5 140.8, 44.2 140.4\nQ 44.9 140.0, 45.9 140.0\nQ 47.1 140.0, 47.8 140.6\nQ 48.5 141.3, 48.5 142.5\nQ 48.5 143.6, 47.6 144.7\nQ 46.7 145.8, 44.9 147.2\nL 48.6 147.2\nL 48.6 148.1\nL 43.2 148.1\nL 43.2 147.3\nQ 44.7 146.2, 45.6 145.5\nQ 46.5 144.7, 46.9 144.0\nQ 47.3 143.2, 47.3 142.5\nQ 47.3 141.7, 47.0 141.3\nQ 46.6 140.9, 45.9 140.9\nQ 45.3 140.9, 44.8 141.1\nQ 44.4 141.4, 44.1 142.0\nL 43.2 141.6\n' fill='#000000'/>\n<path class='atom-6' d='M 52.1 129.9\nL 56.1 136.3\nQ 56.5 136.9, 57.1 138.1\nQ 57.7 139.2, 57.8 139.3\nL 57.8 129.9\nL 59.4 129.9\nL 59.4 142.0\nL 57.7 142.0\nL 53.4 135.0\nQ 52.9 134.2, 52.4 133.2\nQ 51.9 132.3, 51.7 132.0\nL 51.7 142.0\nL 50.2 142.0\nL 50.2 129.9\nL 52.1 129.9\n' fill='#000000'/>\n<path class='atom-8' d='M 230.8 62.4\nQ 230.8 59.5, 232.3 57.9\nQ 233.7 56.2, 236.4 56.2\nQ 239.1 56.2, 240.5 57.9\nQ 242.0 59.5, 242.0 62.4\nQ 242.0 65.3, 240.5 67.0\nQ 239.0 68.7, 236.4 68.7\nQ 233.7 68.7, 232.3 67.0\nQ 230.8 65.4, 230.8 62.4\nM 236.4 67.3\nQ 238.2 67.3, 239.2 66.1\nQ 240.2 64.8, 240.2 62.4\nQ 240.2 60.0, 239.2 58.8\nQ 238.2 57.6, 236.4 57.6\nQ 234.5 57.6, 233.5 58.8\nQ 232.5 60.0, 232.5 62.4\nQ 232.5 64.9, 233.5 66.1\nQ 234.5 67.3, 236.4 67.3\n' fill='#FF0000'/>\n<path class='atom-9' d='M 271.1 124.6\nQ 271.1 121.7, 272.6 120.0\nQ 274.0 118.4, 276.7 118.4\nQ 279.4 118.4, 280.8 120.0\nQ 282.2 121.7, 282.2 124.6\nQ 282.2 127.5, 280.8 129.2\nQ 279.3 130.8, 276.7 130.8\nQ 274.0 130.8, 272.6 129.2\nQ 271.1 127.5, 271.1 124.6\nM 276.7 129.5\nQ 278.5 129.5, 279.5 128.2\nQ 280.5 127.0, 280.5 124.6\nQ 280.5 122.2, 279.5 121.0\nQ 278.5 119.8, 276.7 119.8\nQ 274.8 119.8, 273.8 121.0\nQ 272.8 122.2, 272.8 124.6\nQ 272.8 127.0, 273.8 128.2\nQ 274.8 129.5, 276.7 129.5\n' fill='#FF0000'/>\n<path class='atom-9' d='M 284.1 118.5\nL 285.8 118.5\nL 285.8 123.7\nL 292.0 123.7\nL 292.0 118.5\nL 293.6 118.5\nL 293.6 130.7\nL 292.0 130.7\nL 292.0 125.1\nL 285.8 125.1\nL 285.8 130.7\nL 284.1 130.7\nL 284.1 118.5\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": 1.3492,
          "y": -1.3548,
          "z": -1.0717,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": 1.2655,
          "y": 0.0517,
          "z": -0.6097,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.1143,
          "y": 0.2223,
          "z": 0.3854,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": -1.2486,
          "y": -0.1092,
          "z": -0.2235,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": -2.3768,
          "y": 0.1415,
          "z": 0.7521,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "O",
          "x": -2.2384,
          "y": 0.5785,
          "z": 1.8873,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "N",
          "x": -3.6152,
          "y": -0.1522,
          "z": 0.2589,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "C",
          "x": 2.5947,
          "y": 0.4679,
          "z": 0.033,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "O",
          "x": 3.5524,
          "y": -0.2601,
          "z": 0.2491,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "O",
          "x": 2.6516,
          "y": 1.7795,
          "z": 0.3337,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": 2.1658,
          "y": -1.4364,
          "z": -1.6827,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": 1.5941,
          "y": -1.9356,
          "z": -0.2649,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": 1.1119,
          "y": 0.6839,
          "z": -1.4917,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 0.1003,
          "y": 1.2571,
          "z": 0.7523,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 0.286,
          "y": -0.4026,
          "z": 1.2726,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -1.4219,
          "y": 0.5094,
          "z": -1.1118,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -1.2913,
          "y": -1.1626,
          "z": -0.5222,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": -4.3931,
          "y": -0.0752,
          "z": 0.9015,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": -3.7398,
          "y": -0.7018,
          "z": -0.5799,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": 3.5394,
          "y": 1.8987,
          "z": 0.7321,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "DOUBLE"
        },
        {
          "source": 4,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 8,
          "type": "DOUBLE"
        },
        {
          "source": 7,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 19,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "lys",
    "nameEn": "Lysine",
    "nameZh": "離胺酸 (賴胺酸)",
    "code3": "Lys",
    "code1": "K",
    "category": "帶正電側鏈 (鹼性)",
    "categoryEn": "Positively charged R groups",
    "categoryKey": "positive",
    "categoryColor": "#3b82f6",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](CCCCN)C(=O)O",
    "formula": "C6H14N2O2",
    "mw": 146.19,
    "pI": 9.74,
    "pK1": 2.18,
    "pK2": 8.95,
    "pKR": 10.53,
    "netCharge74": 1,
    "sideChainFormula": "-(CH2)4-NH3+",
    "sideChainGroup": "ε-胺基 (Epsilon-amino group, 4個碳鏈)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "K 代表 Lysine（L 已被 Leucine 捷足先登，英文字母表中排在 L 前面的是 K）。側鏈有 4 個碳鏈，末端為一級胺。",
    "mnemonicFormula": "側鏈有 4 個碳（$\u0007lpha, \beta, \\gamma, \\delta, \\epsilon$），末端是 $\\epsilon$-胺基。生理 pH 下帶 +1 價正電。",
    "examNotes": [
      "⭐【帶正電鹼性 (pKR = 10.53)】：在人體生理 pH (7.4) 下幾乎完全質子化為 -NH3+，淨電荷為 +1！",
      "⭐【純生酮胺基酸】：與 Leucine 並列為僅有的兩個純生酮必需胺基酸！",
      "⭐【表觀遺傳調控中樞 (Epigenetics)】：組蛋白（Histone）尾端富含 Lys，其帶正電與帶負電的 DNA 緊密結合；Lys 的乙醯化（中和正電開啟轉錄）與甲基化是基因表達調控最關鍵機制！",
      "⭐【泛素化標記 (Ubiquitination)】：蛋白質降解標籤（泛素）共價連接於受質蛋白的 Lys 側鏈 $\\epsilon$-胺基上。"
    ],
    "functions": "染色質組蛋白結合與表觀修飾、泛素-蛋白酶體降解途徑連接點、膠原蛋白交聯。",
    "tags": [
      "必需胺基酸",
      "帶正電/鹼性",
      "純生酮",
      "組蛋白乙醯化",
      "4個碳鏈"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 107.2,110.2 L 105.9,95.1 L 108.7,95.1 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 110.3,80.0 L 104.6,80.0 L 105.9,95.1 L 108.7,95.1 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 107.2,110.2 L 140.1,129.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 140.1,129.4 L 173.2,110.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 173.2,110.6 L 206.1,129.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 206.1,129.9 L 239.2,111.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 239.2,111.0 L 253.0,119.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 253.0,119.1 L 266.8,127.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-1 atom-7' d='M 107.2,110.2 L 74.1,129.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 71.2,127.3 L 71.1,143.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 71.1,143.9 L 71.0,160.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 77.0,127.4 L 76.9,143.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 76.9,143.9 L 76.7,160.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 74.1,129.0 L 60.8,121.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 60.8,121.2 L 47.4,113.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 108.9,111.1 L 107.2,110.2 L 105.6,111.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 138.5,128.5 L 140.1,129.4 L 141.8,128.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 171.6,111.5 L 173.2,110.6 L 174.9,111.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 204.5,128.9 L 206.1,129.9 L 207.8,128.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 237.6,112.0 L 239.2,111.0 L 239.9,111.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 75.7,128.1 L 74.1,129.0 L 73.4,128.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 105.1 66.7\nL 108.6 72.4\nQ 109.0 72.9, 109.5 74.0\nQ 110.1 75.0, 110.1 75.0\nL 110.1 66.7\nL 111.6 66.7\nL 111.6 77.5\nL 110.1 77.5\nL 106.3 71.2\nQ 105.8 70.5, 105.4 69.6\nQ 104.9 68.8, 104.8 68.5\nL 104.8 77.5\nL 103.4 77.5\nL 103.4 66.7\nL 105.1 66.7\n' fill='#0000FF'/>\n<path class='atom-0' d='M 113.6 66.7\nL 115.1 66.7\nL 115.1 71.3\nL 120.6 71.3\nL 120.6 66.7\nL 122.1 66.7\nL 122.1 77.5\nL 120.6 77.5\nL 120.6 72.5\nL 115.1 72.5\nL 115.1 77.5\nL 113.6 77.5\nL 113.6 66.7\n' fill='#0000FF'/>\n<path class='atom-0' d='M 124.2 77.1\nQ 124.4 76.4, 125.1 76.0\nQ 125.7 75.6, 126.6 75.6\nQ 127.6 75.6, 128.2 76.2\nQ 128.8 76.8, 128.8 77.9\nQ 128.8 78.9, 128.1 79.9\nQ 127.3 80.9, 125.7 82.0\nL 129.0 82.0\nL 129.0 82.9\nL 124.2 82.9\nL 124.2 82.2\nQ 125.5 81.2, 126.3 80.5\nQ 127.1 79.8, 127.5 79.2\nQ 127.8 78.6, 127.8 77.9\nQ 127.8 77.2, 127.5 76.8\nQ 127.1 76.5, 126.6 76.5\nQ 126.0 76.5, 125.6 76.7\nQ 125.2 76.9, 124.9 77.4\nL 124.2 77.1\n' fill='#0000FF'/>\n<path class='atom-6' d='M 269.7 124.9\nL 273.3 130.6\nQ 273.6 131.2, 274.2 132.2\nQ 274.7 133.2, 274.8 133.3\nL 274.8 124.9\nL 276.2 124.9\nL 276.2 135.7\nL 274.7 135.7\nL 270.9 129.4\nQ 270.5 128.7, 270.0 127.9\nQ 269.6 127.0, 269.4 126.8\nL 269.4 135.7\nL 268.0 135.7\nL 268.0 124.9\nL 269.7 124.9\n' fill='#0000FF'/>\n<path class='atom-6' d='M 278.3 124.9\nL 279.7 124.9\nL 279.7 129.5\nL 285.2 129.5\nL 285.2 124.9\nL 286.7 124.9\nL 286.7 135.7\nL 285.2 135.7\nL 285.2 130.7\nL 279.7 130.7\nL 279.7 135.7\nL 278.3 135.7\nL 278.3 124.9\n' fill='#0000FF'/>\n<path class='atom-6' d='M 288.8 135.3\nQ 289.1 134.6, 289.7 134.3\nQ 290.3 133.9, 291.2 133.9\nQ 292.3 133.9, 292.9 134.5\nQ 293.5 135.1, 293.5 136.1\nQ 293.5 137.2, 292.7 138.1\nQ 291.9 139.1, 290.3 140.3\nL 293.6 140.3\nL 293.6 141.1\nL 288.8 141.1\nL 288.8 140.4\nQ 290.1 139.5, 290.9 138.8\nQ 291.7 138.1, 292.1 137.4\nQ 292.5 136.8, 292.5 136.1\nQ 292.5 135.5, 292.1 135.1\nQ 291.8 134.7, 291.2 134.7\nQ 290.6 134.7, 290.2 134.9\nQ 289.9 135.2, 289.6 135.7\nL 288.8 135.3\n' fill='#0000FF'/>\n<path class='atom-8' d='M 68.9 167.1\nQ 68.9 164.6, 70.2 163.1\nQ 71.4 161.7, 73.8 161.7\nQ 76.2 161.7, 77.5 163.1\nQ 78.8 164.6, 78.8 167.1\nQ 78.8 169.8, 77.5 171.3\nQ 76.2 172.7, 73.8 172.7\nQ 71.5 172.7, 70.2 171.3\nQ 68.9 169.8, 68.9 167.1\nM 73.8 171.5\nQ 75.5 171.5, 76.4 170.4\nQ 77.3 169.3, 77.3 167.1\nQ 77.3 165.0, 76.4 164.0\nQ 75.5 162.9, 73.8 162.9\nQ 72.2 162.9, 71.3 163.9\nQ 70.4 165.0, 70.4 167.1\nQ 70.4 169.3, 71.3 170.4\nQ 72.2 171.5, 73.8 171.5\n' fill='#FF0000'/>\n<path class='atom-9' d='M 25.6 104.4\nL 27.1 104.4\nL 27.1 109.0\nL 32.6 109.0\nL 32.6 104.4\nL 34.0 104.4\nL 34.0 115.2\nL 32.6 115.2\nL 32.6 110.2\nL 27.1 110.2\nL 27.1 115.2\nL 25.6 115.2\nL 25.6 104.4\n' fill='#FF0000'/>\n<path class='atom-9' d='M 36.3 109.8\nQ 36.3 107.2, 37.5 105.7\nQ 38.8 104.3, 41.2 104.3\nQ 43.6 104.3, 44.9 105.7\nQ 46.2 107.2, 46.2 109.8\nQ 46.2 112.4, 44.9 113.9\nQ 43.6 115.4, 41.2 115.4\nQ 38.8 115.4, 37.5 113.9\nQ 36.3 112.4, 36.3 109.8\nM 41.2 114.1\nQ 42.9 114.1, 43.7 113.0\nQ 44.6 111.9, 44.6 109.8\nQ 44.6 107.6, 43.7 106.6\nQ 42.9 105.5, 41.2 105.5\nQ 39.6 105.5, 38.7 106.6\nQ 37.8 107.6, 37.8 109.8\nQ 37.8 111.9, 38.7 113.0\nQ 39.6 114.1, 41.2 114.1\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 108.1,106.2 L 137.9,123.7 L 137.8,134.8 L 103.2,114.5 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 170.4,105.3 L 170.3,116.3 L 137.8,134.8 L 137.9,123.7 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 170.4,105.3 L 202.6,124.1 L 202.6,135.2 L 170.3,116.3 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 235.1,105.7 L 235.1,116.7 L 202.6,135.2 L 202.6,124.1 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 235.1,105.7 L 269.7,126.0 L 264.9,134.2 L 235.1,116.7 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='137.9' cy='129.2' rx='7.5' ry='7.5' class='atom-2'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='170.4' cy='110.8' rx='7.5' ry='7.5' class='atom-3'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='202.6' cy='129.7' rx='7.5' ry='7.5' class='atom-4'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='235.1' cy='111.2' rx='7.5' ry='7.5' class='atom-5'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='275.9' cy='132.7' rx='17.7' ry='11.2' class='atom-6'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 105.6,110.4 L 104.3,95.5 L 107.1,95.6 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 108.6,80.8 L 103.0,80.7 L 104.3,95.5 L 107.1,95.6 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 105.6,110.4 L 137.9,129.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 137.9,129.2 L 170.4,110.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 170.4,110.8 L 202.6,129.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 202.6,129.7 L 235.1,111.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 235.1,111.2 L 262.1,127.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-1 atom-7' d='M 105.6,110.4 L 73.2,128.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 70.4,127.2 L 70.3,143.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 70.3,143.4 L 70.1,159.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 76.0,127.2 L 75.9,143.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 75.9,143.4 L 75.8,159.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 73.2,128.8 L 60.1,121.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 60.1,121.2 L 47.0,113.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 107.2,111.3 L 105.6,110.4 L 104.0,111.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 136.3,128.3 L 137.9,129.2 L 139.5,128.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 168.7,111.7 L 170.4,110.8 L 172.0,111.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 201.0,128.7 L 202.6,129.7 L 204.2,128.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 233.5,112.1 L 235.1,111.2 L 236.4,112.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 74.8,127.9 L 73.2,128.8 L 72.5,128.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 103.5 67.7\nL 107.0 73.3\nQ 107.4 73.8, 107.9 74.9\nQ 108.5 75.9, 108.5 75.9\nL 108.5 67.7\nL 109.9 67.7\nL 109.9 78.3\nL 108.4 78.3\nL 104.7 72.1\nQ 104.3 71.4, 103.8 70.6\nQ 103.4 69.8, 103.2 69.5\nL 103.2 78.3\nL 101.9 78.3\nL 101.9 67.7\nL 103.5 67.7\n' fill='#0000FF'/>\n<path class='atom-0' d='M 111.9 67.7\nL 113.4 67.7\nL 113.4 72.2\nL 118.8 72.2\nL 118.8 67.7\nL 120.2 67.7\nL 120.2 78.3\nL 118.8 78.3\nL 118.8 73.4\nL 113.4 73.4\nL 113.4 78.3\nL 111.9 78.3\nL 111.9 67.7\n' fill='#0000FF'/>\n<path class='atom-0' d='M 122.3 77.9\nQ 122.5 77.2, 123.1 76.9\nQ 123.7 76.5, 124.6 76.5\nQ 125.7 76.5, 126.2 77.1\nQ 126.8 77.6, 126.8 78.7\nQ 126.8 79.7, 126.1 80.7\nQ 125.3 81.6, 123.7 82.8\nL 127.0 82.8\nL 127.0 83.6\nL 122.2 83.6\nL 122.2 82.9\nQ 123.6 82.0, 124.3 81.3\nQ 125.1 80.6, 125.5 80.0\nQ 125.9 79.4, 125.9 78.7\nQ 125.9 78.0, 125.5 77.7\nQ 125.2 77.3, 124.6 77.3\nQ 124.0 77.3, 123.7 77.5\nQ 123.3 77.7, 123.0 78.2\nL 122.3 77.9\n' fill='#0000FF'/>\n<path class='atom-6' d='M 265.0 124.8\nL 268.5 130.4\nQ 268.8 131.0, 269.4 132.0\nQ 269.9 133.0, 269.9 133.0\nL 269.9 124.8\nL 271.3 124.8\nL 271.3 135.4\nL 269.9 135.4\nL 266.2 129.3\nQ 265.7 128.5, 265.3 127.7\nQ 264.8 126.9, 264.7 126.6\nL 264.7 135.4\nL 263.3 135.4\nL 263.3 124.8\nL 265.0 124.8\n' fill='#000000'/>\n<path class='atom-6' d='M 273.4 124.8\nL 274.8 124.8\nL 274.8 129.3\nL 280.2 129.3\nL 280.2 124.8\nL 281.6 124.8\nL 281.6 135.4\nL 280.2 135.4\nL 280.2 130.5\nL 274.8 130.5\nL 274.8 135.4\nL 273.4 135.4\nL 273.4 124.8\n' fill='#000000'/>\n<path class='atom-6' d='M 283.7 135.0\nQ 284.0 134.4, 284.6 134.0\nQ 285.2 133.6, 286.0 133.6\nQ 287.1 133.6, 287.7 134.2\nQ 288.3 134.8, 288.3 135.8\nQ 288.3 136.8, 287.5 137.8\nQ 286.8 138.7, 285.2 139.9\nL 288.4 139.9\nL 288.4 140.7\nL 283.7 140.7\nL 283.7 140.0\nQ 285.0 139.1, 285.8 138.4\nQ 286.5 137.7, 286.9 137.1\nQ 287.3 136.5, 287.3 135.8\nQ 287.3 135.2, 287.0 134.8\nQ 286.6 134.4, 286.0 134.4\nQ 285.5 134.4, 285.1 134.6\nQ 284.7 134.9, 284.5 135.4\nL 283.7 135.0\n' fill='#000000'/>\n<path class='atom-8' d='M 68.0 166.2\nQ 68.0 163.7, 69.3 162.3\nQ 70.6 160.8, 72.9 160.8\nQ 75.3 160.8, 76.5 162.3\nQ 77.8 163.7, 77.8 166.2\nQ 77.8 168.8, 76.5 170.3\nQ 75.2 171.7, 72.9 171.7\nQ 70.6 171.7, 69.3 170.3\nQ 68.0 168.8, 68.0 166.2\nM 72.9 170.5\nQ 74.5 170.5, 75.4 169.4\nQ 76.3 168.3, 76.3 166.2\nQ 76.3 164.1, 75.4 163.1\nQ 74.5 162.0, 72.9 162.0\nQ 71.3 162.0, 70.4 163.1\nQ 69.5 164.1, 69.5 166.2\nQ 69.5 168.4, 70.4 169.4\nQ 71.3 170.5, 72.9 170.5\n' fill='#FF0000'/>\n<path class='atom-9' d='M 25.6 104.7\nL 27.0 104.7\nL 27.0 109.2\nL 32.4 109.2\nL 32.4 104.7\nL 33.9 104.7\nL 33.9 115.3\nL 32.4 115.3\nL 32.4 110.4\nL 27.0 110.4\nL 27.0 115.3\nL 25.6 115.3\nL 25.6 104.7\n' fill='#FF0000'/>\n<path class='atom-9' d='M 36.1 110.0\nQ 36.1 107.4, 37.3 106.0\nQ 38.6 104.6, 40.9 104.6\nQ 43.3 104.6, 44.5 106.0\nQ 45.8 107.4, 45.8 110.0\nQ 45.8 112.5, 44.5 114.0\nQ 43.2 115.4, 40.9 115.4\nQ 38.6 115.4, 37.3 114.0\nQ 36.1 112.5, 36.1 110.0\nM 40.9 114.2\nQ 42.5 114.2, 43.4 113.2\nQ 44.3 112.1, 44.3 110.0\nQ 44.3 107.9, 43.4 106.8\nQ 42.5 105.8, 40.9 105.8\nQ 39.3 105.8, 38.4 106.8\nQ 37.5 107.9, 37.5 110.0\nQ 37.5 112.1, 38.4 113.2\nQ 39.3 114.2, 40.9 114.2\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -2.3348,
          "y": 0.3031,
          "z": -1.8411,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -1.9519,
          "y": -0.5152,
          "z": -0.667,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.4277,
          "y": -0.6833,
          "z": -0.5629,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 0.3547,
          "y": 0.6272,
          "z": -0.3963,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 1.8694,
          "y": 0.416,
          "z": -0.2843,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "C",
          "x": 2.2901,
          "y": -0.2636,
          "z": 1.0189,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "N",
          "x": 3.7454,
          "y": -0.3364,
          "z": 1.0986,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "C",
          "x": -2.5475,
          "y": 0.0452,
          "z": 0.6338,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 8,
          "sym": "O",
          "x": -2.1978,
          "y": -0.2273,
          "z": 1.7711,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "O",
          "x": -3.5817,
          "y": 0.8933,
          "z": 0.4303,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -3.3525,
          "y": 0.413,
          "z": -1.8099,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -1.9873,
          "y": 1.253,
          "z": -1.7054,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -2.4036,
          "y": -1.505,
          "z": -0.8036,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -0.2142,
          "y": -1.3456,
          "z": 0.2841,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -0.0646,
          "y": -1.202,
          "z": -1.4597,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": 0.1755,
          "y": 1.2717,
          "z": -1.2645,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -0.0007,
          "y": 1.1749,
          "z": 0.4841,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 2.2235,
          "y": -0.1649,
          "z": -1.1453,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 2.3532,
          "y": 1.3996,
          "z": -0.3477,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": 1.9138,
          "y": 0.3021,
          "z": 1.8777,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": 1.8831,
          "y": -1.2773,
          "z": 1.0798,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": 4.0113,
          "y": -0.8303,
          "z": 1.9496,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 22,
          "sym": "H",
          "x": 4.1038,
          "y": -0.8916,
          "z": 0.3226,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 23,
          "sym": "H",
          "x": -3.8596,
          "y": 1.1434,
          "z": 1.3369,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 8,
          "type": "DOUBLE"
        },
        {
          "source": 7,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 21,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 22,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 23,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "arg",
    "nameEn": "Arginine",
    "nameZh": "精胺酸",
    "code3": "Arg",
    "code1": "R",
    "category": "帶正電側鏈 (鹼性)",
    "categoryEn": "Positively charged R groups",
    "categoryKey": "positive",
    "categoryColor": "#3b82f6",
    "essential": false,
    "essentialType": "條件必需 (幼童成長期必需)",
    "smiles": "N[C@@H](CCCNC(=N)N)C(=O)O",
    "formula": "C6H14N4O2",
    "mw": 174.2,
    "pI": 10.76,
    "pK1": 2.17,
    "pK2": 9.04,
    "pKR": 12.48,
    "netCharge74": 1,
    "sideChainFormula": "-(CH2)3-NH-C(=NH2+)-NH2",
    "sideChainGroup": "胍基 (Guanidinium group, 側鏈含3個N)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "R 代表 aRginine（發音加重 R 卷舌音）。側鏈胍基含 3 個氮原子。",
    "mnemonicFormula": "側鏈含 3 個碳 + 胍基（Guanidinium）。胍基共振結構極為穩定，是鹼性最強的胺基酸！",
    "examNotes": [
      "⭐【鹼性最強、等電點最高】：側鏈胍基具高度共振穩定性，pKR 高達 12.48，pI = 10.76，在所有生理及常規生化條件下皆 100% 帶 +1 正電荷！",
      "⭐【尿素循環 (Urea Cycle) 樞紐】：精胺酸酶（Arginase）將 Arg 水解生成「尿素 (Urea)」與鳥胺酸（Ornithine），是人體排出多餘氨的最後關鍵步驟！",
      "⭐【一氧化氮 (NO) 生成前驅物】：在 NO 合成酶（NOS）催化下，Arg 氧化生成血管舒張信號分子 NO 與瓜胺酸（Citrulline）。"
    ],
    "functions": "尿素循環清除氨毒、合成一氧化氮 (NO) 舒張血管、肌酸合成前體。",
    "tags": [
      "帶正電/鹼性",
      "鹼性最強 pKR 12.48",
      "側鏈含3個N胍基",
      "尿素循環",
      "合成NO"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 221.2,126.4 L 223.0,139.7 L 220.5,139.8 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 219.8,153.3 L 224.9,153.1 L 223.0,139.7 L 220.5,139.8 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 221.2,126.4 L 191.0,110.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 191.0,110.6 L 162.2,128.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 162.2,128.8 L 132.1,113.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 132.1,113.0 L 120.1,120.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 120.1,120.6 L 108.2,128.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 98.4,128.7 L 85.7,122.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 85.7,122.0 L 73.1,115.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 75.7,116.8 L 75.1,102.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 75.1,102.1 L 74.5,87.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 70.6,117.0 L 70.0,102.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 70.0,102.3 L 69.4,87.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 73.1,115.4 L 61.1,123.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 61.1,123.0 L 49.2,130.5' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-1 atom-9' d='M 221.2,126.4 L 250.0,108.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 252.6,109.5 L 252.0,94.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 252.0,94.9 L 251.4,80.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 247.5,109.7 L 246.9,95.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 246.9,95.1 L 246.3,80.5' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 250.0,108.1 L 262.3,114.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 262.3,114.6 L 274.5,121.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 219.7,125.6 L 221.2,126.4 L 222.7,125.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 192.5,111.3 L 191.0,110.6 L 189.6,111.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 163.7,127.9 L 162.2,128.8 L 160.7,128.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 133.6,113.8 L 132.1,113.0 L 131.5,113.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 73.7,115.7 L 73.1,115.4 L 72.5,115.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 248.6,109.0 L 250.0,108.1 L 250.6,108.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 220.4 155.5\nL 223.7 160.7\nQ 224.0 161.2, 224.5 162.2\nQ 225.0 163.1, 225.1 163.2\nL 225.1 155.5\nL 226.4 155.5\nL 226.4 165.4\nL 225.0 165.4\nL 221.5 159.6\nQ 221.1 159.0, 220.7 158.2\nQ 220.3 157.4, 220.1 157.2\nL 220.1 165.4\nL 218.9 165.4\nL 218.9 155.5\nL 220.4 155.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 228.3 155.5\nL 229.6 155.5\nL 229.6 159.7\nL 234.7 159.7\nL 234.7 155.5\nL 236.0 155.5\nL 236.0 165.4\nL 234.7 165.4\nL 234.7 160.8\nL 229.6 160.8\nL 229.6 165.4\nL 228.3 165.4\nL 228.3 155.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 238.0 165.0\nQ 238.2 164.4, 238.8 164.1\nQ 239.3 163.7, 240.1 163.7\nQ 241.1 163.7, 241.7 164.2\nQ 242.2 164.8, 242.2 165.7\nQ 242.2 166.7, 241.5 167.6\nQ 240.8 168.5, 239.3 169.6\nL 242.4 169.6\nL 242.4 170.3\nL 237.9 170.3\nL 237.9 169.7\nQ 239.2 168.8, 239.9 168.2\nQ 240.6 167.5, 241.0 167.0\nQ 241.3 166.4, 241.3 165.8\nQ 241.3 165.2, 241.0 164.8\nQ 240.7 164.5, 240.1 164.5\nQ 239.6 164.5, 239.3 164.7\nQ 238.9 164.9, 238.7 165.3\nL 238.0 165.0\n' fill='#0000FF'/>\n<path class='atom-5' d='M 101.1 126.3\nL 104.3 131.5\nQ 104.6 132.0, 105.2 133.0\nQ 105.7 133.9, 105.7 134.0\nL 105.7 126.3\nL 107.0 126.3\nL 107.0 136.2\nL 105.7 136.2\nL 102.2 130.4\nQ 101.8 129.8, 101.3 129.0\nQ 100.9 128.2, 100.8 128.0\nL 100.8 136.2\nL 99.5 136.2\nL 99.5 126.3\nL 101.1 126.3\n' fill='#0000FF'/>\n<path class='atom-5' d='M 99.4 137.2\nL 100.7 137.2\nL 100.7 141.4\nL 105.8 141.4\nL 105.8 137.2\nL 107.1 137.2\nL 107.1 147.1\nL 105.8 147.1\nL 105.8 142.5\nL 100.7 142.5\nL 100.7 147.1\nL 99.4 147.1\nL 99.4 137.2\n' fill='#0000FF'/>\n<path class='atom-7' d='M 69.5 76.4\nL 72.7 81.7\nQ 73.1 82.2, 73.6 83.1\nQ 74.1 84.0, 74.1 84.1\nL 74.1 76.4\nL 75.4 76.4\nL 75.4 86.3\nL 74.1 86.3\nL 70.6 80.6\nQ 70.2 79.9, 69.8 79.1\nQ 69.3 78.4, 69.2 78.1\nL 69.2 86.3\nL 67.9 86.3\nL 67.9 76.4\nL 69.5 76.4\n' fill='#0000FF'/>\n<path class='atom-7' d='M 77.4 76.4\nL 78.7 76.4\nL 78.7 80.6\nL 83.8 80.6\nL 83.8 76.4\nL 85.1 76.4\nL 85.1 86.3\nL 83.8 86.3\nL 83.8 81.7\nL 78.7 81.7\nL 78.7 86.3\nL 77.4 86.3\nL 77.4 76.4\n' fill='#0000FF'/>\n<path class='atom-8' d='M 25.2 128.7\nL 26.5 128.7\nL 26.5 132.9\nL 31.6 132.9\nL 31.6 128.7\nL 32.9 128.7\nL 32.9 138.6\nL 31.6 138.6\nL 31.6 134.0\nL 26.5 134.0\nL 26.5 138.6\nL 25.2 138.6\nL 25.2 128.7\n' fill='#0000FF'/>\n<path class='atom-8' d='M 34.9 138.2\nQ 35.1 137.6, 35.7 137.3\nQ 36.2 136.9, 37.0 136.9\nQ 38.0 136.9, 38.6 137.5\nQ 39.1 138.0, 39.1 139.0\nQ 39.1 139.9, 38.4 140.8\nQ 37.7 141.7, 36.2 142.8\nL 39.3 142.8\nL 39.3 143.6\nL 34.8 143.6\nL 34.8 142.9\nQ 36.1 142.1, 36.8 141.4\nQ 37.5 140.8, 37.9 140.2\nQ 38.2 139.6, 38.2 139.0\nQ 38.2 138.4, 37.9 138.0\nQ 37.6 137.7, 37.0 137.7\nQ 36.5 137.7, 36.2 137.9\nQ 35.8 138.1, 35.6 138.6\nL 34.9 138.2\n' fill='#0000FF'/>\n<path class='atom-8' d='M 42.1 128.7\nL 45.4 133.9\nQ 45.7 134.5, 46.2 135.4\nQ 46.7 136.3, 46.7 136.4\nL 46.7 128.7\nL 48.1 128.7\nL 48.1 138.6\nL 46.7 138.6\nL 43.2 132.9\nQ 42.8 132.2, 42.4 131.4\nQ 42.0 130.6, 41.8 130.4\nL 41.8 138.6\nL 40.5 138.6\nL 40.5 128.7\nL 42.1 128.7\n' fill='#0000FF'/>\n<path class='atom-10' d='M 244.1 74.1\nQ 244.1 71.7, 245.2 70.4\nQ 246.4 69.1, 248.6 69.1\nQ 250.8 69.1, 252.0 70.4\nQ 253.2 71.7, 253.2 74.1\nQ 253.2 76.5, 252.0 77.9\nQ 250.8 79.3, 248.6 79.3\nQ 246.4 79.3, 245.2 77.9\nQ 244.1 76.5, 244.1 74.1\nM 248.6 78.1\nQ 250.1 78.1, 250.9 77.1\nQ 251.8 76.1, 251.8 74.1\nQ 251.8 72.2, 250.9 71.2\nQ 250.1 70.2, 248.6 70.2\nQ 247.1 70.2, 246.3 71.2\nQ 245.5 72.2, 245.5 74.1\nQ 245.5 76.1, 246.3 77.1\nQ 247.1 78.1, 248.6 78.1\n' fill='#FF0000'/>\n<path class='atom-11' d='M 275.6 124.0\nQ 275.6 121.6, 276.8 120.3\nQ 278.0 118.9, 280.2 118.9\nQ 282.4 118.9, 283.6 120.3\nQ 284.7 121.6, 284.7 124.0\nQ 284.7 126.4, 283.5 127.8\nQ 282.4 129.1, 280.2 129.1\nQ 278.0 129.1, 276.8 127.8\nQ 275.6 126.4, 275.6 124.0\nM 280.2 128.0\nQ 281.7 128.0, 282.5 127.0\nQ 283.3 126.0, 283.3 124.0\nQ 283.3 122.0, 282.5 121.0\nQ 281.7 120.1, 280.2 120.1\nQ 278.7 120.1, 277.8 121.0\nQ 277.0 122.0, 277.0 124.0\nQ 277.0 126.0, 277.8 127.0\nQ 278.7 128.0, 280.2 128.0\n' fill='#FF0000'/>\n<path class='atom-11' d='M 286.3 119.0\nL 287.6 119.0\nL 287.6 123.3\nL 292.7 123.3\nL 292.7 119.0\nL 294.0 119.0\nL 294.0 129.0\nL 292.7 129.0\nL 292.7 124.4\nL 287.6 124.4\nL 287.6 129.0\nL 286.3 129.0\nL 286.3 119.0\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 192.7,105.7 L 224.6,122.4 L 220.6,130.0 L 193.1,115.6 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 192.7,105.7 L 193.1,115.6 L 164.8,133.5 L 164.4,123.6 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 134.7,108.1 L 164.4,123.6 L 164.8,133.5 L 135.1,118.0 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 134.7,108.1 L 135.1,118.0 L 106.8,135.9 L 106.4,126.0 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 81.1,112.8 L 106.4,126.0 L 106.8,135.9 L 77.2,120.4 L 77.0,115.4 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 79.9,81.8 L 81.1,112.8 L 77.0,115.4 L 72.6,113.1 L 71.3,82.1 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-7 atom-6 atom-8' d='M 72.6,113.1 L 77.0,115.4 L 77.2,120.4 L 51.0,137.0 L 46.4,129.7 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='192.9' cy='110.7' rx='6.7' ry='6.7' class='atom-2'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='164.6' cy='128.6' rx='6.7' ry='6.7' class='atom-3'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='134.9' cy='113.1' rx='6.7' ry='6.7' class='atom-4'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='106.6' cy='136.4' rx='6.7' ry='14.7' class='atom-5'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='77.0' cy='115.4' rx='6.7' ry='6.7' class='atom-6'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='80.4' cy='82.0' rx='12.2' ry='7.0' class='atom-7'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='41.0' cy='135.8' rx='16.2' ry='10.5' class='atom-8'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 222.6,126.2 L 224.4,139.3 L 221.9,139.4 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 221.2,152.6 L 226.2,152.4 L 224.4,139.3 L 221.9,139.4 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 222.6,126.2 L 192.9,110.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 192.9,110.7 L 164.6,128.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 164.6,128.6 L 134.9,113.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 134.9,113.1 L 111.5,127.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 101.8,128.4 L 77.0,115.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 79.5,116.8 L 78.3,87.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 74.5,117.0 L 73.3,88.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 77.0,115.4 L 53.5,130.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-1 atom-9' d='M 222.6,126.2 L 250.9,108.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 253.5,109.6 L 252.9,95.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 252.9,95.3 L 252.3,81.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 248.4,109.8 L 247.8,95.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-9 atom-10' d='M 247.8,95.5 L 247.3,81.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 250.9,108.3 L 262.9,114.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-9 atom-11' d='M 262.9,114.6 L 274.9,120.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 221.1,125.4 L 222.6,126.2 L 224.0,125.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 194.4,111.4 L 192.9,110.7 L 191.5,111.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 166.0,127.7 L 164.6,128.6 L 163.1,127.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 136.4,113.8 L 134.9,113.1 L 133.8,113.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 78.2,116.1 L 77.0,115.4 L 75.8,116.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 249.5,109.2 L 250.9,108.3 L 251.5,108.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 221.8 154.7\nL 225.0 160.0\nQ 225.3 160.5, 225.9 161.4\nQ 226.4 162.4, 226.4 162.4\nL 226.4 154.7\nL 227.7 154.7\nL 227.7 164.6\nL 226.4 164.6\nL 222.9 158.9\nQ 222.5 158.2, 222.0 157.5\nQ 221.6 156.7, 221.5 156.5\nL 221.5 164.6\nL 220.2 164.6\nL 220.2 154.7\nL 221.8 154.7\n' fill='#0000FF'/>\n<path class='atom-0' d='M 229.6 154.7\nL 231.0 154.7\nL 231.0 158.9\nL 236.0 158.9\nL 236.0 154.7\nL 237.4 154.7\nL 237.4 164.6\nL 236.0 164.6\nL 236.0 160.1\nL 231.0 160.1\nL 231.0 164.6\nL 229.6 164.6\nL 229.6 154.7\n' fill='#0000FF'/>\n<path class='atom-0' d='M 239.3 164.3\nQ 239.6 163.7, 240.1 163.3\nQ 240.7 163.0, 241.5 163.0\nQ 242.5 163.0, 243.0 163.5\nQ 243.6 164.1, 243.6 165.0\nQ 243.6 166.0, 242.9 166.9\nQ 242.2 167.8, 240.7 168.9\nL 243.7 168.9\nL 243.7 169.6\nL 239.3 169.6\nL 239.3 169.0\nQ 240.5 168.1, 241.2 167.5\nQ 242.0 166.8, 242.3 166.2\nQ 242.7 165.7, 242.7 165.1\nQ 242.7 164.4, 242.4 164.1\nQ 242.0 163.7, 241.5 163.7\nQ 241.0 163.7, 240.6 163.9\nQ 240.3 164.1, 240.0 164.6\nL 239.3 164.3\n' fill='#0000FF'/>\n<path class='atom-5' d='M 104.4 126.0\nL 107.7 131.3\nQ 108.0 131.8, 108.5 132.7\nQ 109.1 133.7, 109.1 133.7\nL 109.1 126.0\nL 110.4 126.0\nL 110.4 135.9\nL 109.0 135.9\nL 105.6 130.2\nQ 105.1 129.5, 104.7 128.8\nQ 104.3 128.0, 104.2 127.7\nL 104.2 135.9\nL 102.9 135.9\nL 102.9 126.0\nL 104.4 126.0\n' fill='#000000'/>\n<path class='atom-5' d='M 102.8 136.9\nL 104.1 136.9\nL 104.1 141.1\nL 109.2 141.1\nL 109.2 136.9\nL 110.5 136.9\nL 110.5 146.8\nL 109.2 146.8\nL 109.2 142.3\nL 104.1 142.3\nL 104.1 146.8\nL 102.8 146.8\nL 102.8 136.9\n' fill='#000000'/>\n<path class='atom-7' d='M 73.4 77.0\nL 76.6 82.3\nQ 77.0 82.8, 77.5 83.7\nQ 78.0 84.7, 78.0 84.7\nL 78.0 77.0\nL 79.3 77.0\nL 79.3 86.9\nL 78.0 86.9\nL 74.5 81.2\nQ 74.1 80.5, 73.7 79.7\nQ 73.2 79.0, 73.1 78.7\nL 73.1 86.9\nL 71.8 86.9\nL 71.8 77.0\nL 73.4 77.0\n' fill='#000000'/>\n<path class='atom-7' d='M 81.3 77.0\nL 82.6 77.0\nL 82.6 81.2\nL 87.7 81.2\nL 87.7 77.0\nL 89.0 77.0\nL 89.0 86.9\nL 87.7 86.9\nL 87.7 82.3\nL 82.6 82.3\nL 82.6 86.9\nL 81.3 86.9\nL 81.3 77.0\n' fill='#000000'/>\n<path class='atom-8' d='M 29.5 128.4\nL 30.9 128.4\nL 30.9 132.6\nL 35.9 132.6\nL 35.9 128.4\nL 37.3 128.4\nL 37.3 138.3\nL 35.9 138.3\nL 35.9 133.7\nL 30.9 133.7\nL 30.9 138.3\nL 29.5 138.3\nL 29.5 128.4\n' fill='#000000'/>\n<path class='atom-8' d='M 39.2 138.0\nQ 39.5 137.4, 40.0 137.0\nQ 40.6 136.7, 41.4 136.7\nQ 42.4 136.7, 43.0 137.2\nQ 43.5 137.7, 43.5 138.7\nQ 43.5 139.7, 42.8 140.6\nQ 42.1 141.5, 40.6 142.5\nL 43.6 142.5\nL 43.6 143.3\nL 39.2 143.3\nL 39.2 142.7\nQ 40.4 141.8, 41.2 141.1\nQ 41.9 140.5, 42.2 139.9\nQ 42.6 139.3, 42.6 138.7\nQ 42.6 138.1, 42.3 137.7\nQ 42.0 137.4, 41.4 137.4\nQ 40.9 137.4, 40.5 137.6\nQ 40.2 137.8, 39.9 138.3\nL 39.2 138.0\n' fill='#000000'/>\n<path class='atom-8' d='M 46.5 128.4\nL 49.7 133.7\nQ 50.0 134.2, 50.6 135.1\nQ 51.1 136.1, 51.1 136.1\nL 51.1 128.4\nL 52.4 128.4\nL 52.4 138.3\nL 51.1 138.3\nL 47.6 132.6\nQ 47.2 131.9, 46.7 131.1\nQ 46.3 130.4, 46.2 130.1\nL 46.2 138.3\nL 44.9 138.3\nL 44.9 128.4\nL 46.5 128.4\n' fill='#000000'/>\n<path class='atom-10' d='M 245.0 74.8\nQ 245.0 72.5, 246.1 71.1\nQ 247.3 69.8, 249.5 69.8\nQ 251.7 69.8, 252.9 71.1\nQ 254.1 72.5, 254.1 74.8\nQ 254.1 77.3, 252.9 78.6\nQ 251.7 80.0, 249.5 80.0\nQ 247.3 80.0, 246.1 78.6\nQ 245.0 77.3, 245.0 74.8\nM 249.5 78.9\nQ 251.0 78.9, 251.8 77.9\nQ 252.7 76.8, 252.7 74.8\nQ 252.7 72.9, 251.8 71.9\nQ 251.0 70.9, 249.5 70.9\nQ 248.0 70.9, 247.2 71.9\nQ 246.4 72.9, 246.4 74.8\nQ 246.4 76.8, 247.2 77.9\nQ 248.0 78.9, 249.5 78.9\n' fill='#FF0000'/>\n<path class='atom-11' d='M 276.0 123.9\nQ 276.0 121.5, 277.2 120.1\nQ 278.4 118.8, 280.6 118.8\nQ 282.8 118.8, 283.9 120.1\nQ 285.1 121.5, 285.1 123.9\nQ 285.1 126.3, 283.9 127.6\nQ 282.7 129.0, 280.6 129.0\nQ 278.4 129.0, 277.2 127.6\nQ 276.0 126.3, 276.0 123.9\nM 280.6 127.9\nQ 282.1 127.9, 282.9 126.9\nQ 283.7 125.8, 283.7 123.9\nQ 283.7 121.9, 282.9 120.9\nQ 282.1 119.9, 280.6 119.9\nQ 279.0 119.9, 278.2 120.9\nQ 277.4 121.9, 277.4 123.9\nQ 277.4 125.9, 278.2 126.9\nQ 279.0 127.9, 280.6 127.9\n' fill='#FF0000'/>\n<path class='atom-11' d='M 286.7 118.9\nL 288.0 118.9\nL 288.0 123.1\nL 293.1 123.1\nL 293.1 118.9\nL 294.4 118.9\nL 294.4 128.8\nL 293.1 128.8\nL 293.1 124.3\nL 288.0 124.3\nL 288.0 128.8\nL 286.7 128.8\nL 286.7 118.9\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -2.2937,
          "y": -1.0834,
          "z": -1.6938,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -2.2334,
          "y": -0.8114,
          "z": -0.2375,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -1.2885,
          "y": 0.3621,
          "z": 0.0481,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 0.1678,
          "y": 0.051,
          "z": -0.3112,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 1.0785,
          "y": 1.2385,
          "z": -0.0009,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "N",
          "x": 2.4626,
          "y": 0.9266,
          "z": -0.3252,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": 3.2424,
          "y": 0.2091,
          "z": 0.5156,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "N",
          "x": 2.927,
          "y": -0.1326,
          "z": 1.7091,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "N",
          "x": 4.4244,
          "y": -0.097,
          "z": -0.0548,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 9,
          "sym": "C",
          "x": -3.6412,
          "y": -0.5062,
          "z": 0.2905,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "O",
          "x": -4.6534,
          "y": -0.3747,
          "z": -0.382,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "O",
          "x": -3.6975,
          "y": -0.4089,
          "z": 1.6327,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -2.9435,
          "y": -1.8586,
          "z": -1.8426,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -2.7532,
          "y": -0.2888,
          "z": -2.1452,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -1.883,
          "y": -1.7223,
          "z": 0.2609,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -1.3401,
          "y": 0.623,
          "z": 1.113,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": -1.6238,
          "y": 1.2543,
          "z": -0.4976,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 0.2544,
          "y": -0.199,
          "z": -1.3755,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 0.4984,
          "y": -0.8332,
          "z": 0.2474,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": 0.985,
          "y": 1.5439,
          "z": 1.0479,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 20,
          "sym": "H",
          "x": 0.7734,
          "y": 2.0995,
          "z": -0.6066,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 21,
          "sym": "H",
          "x": 2.5893,
          "y": 0.6715,
          "z": -1.2974,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 22,
          "sym": "H",
          "x": 3.6798,
          "y": -0.6836,
          "z": 2.1209,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 23,
          "sym": "H",
          "x": 4.7755,
          "y": 0.6555,
          "z": -0.6357,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 24,
          "sym": "H",
          "x": 5.1352,
          "y": -0.4038,
          "z": 0.5962,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 25,
          "sym": "H",
          "x": -4.6424,
          "y": -0.2315,
          "z": 1.8235,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "DOUBLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 10,
          "type": "DOUBLE"
        },
        {
          "source": 9,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 19,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 20,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 21,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 22,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 23,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 24,
          "type": "SINGLE"
        },
        {
          "source": 11,
          "target": 25,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "his",
    "nameEn": "Histidine",
    "nameZh": "組胺酸",
    "code3": "His",
    "code1": "H",
    "category": "帶正電側鏈 (鹼性)",
    "categoryEn": "Positively charged R groups",
    "categoryKey": "positive",
    "categoryColor": "#3b82f6",
    "essential": true,
    "essentialType": "必需胺基酸 (Essential)",
    "smiles": "N[C@@H](Cc1c[nH]cn1)C(=O)O",
    "formula": "C6H9N3O2",
    "mw": 155.16,
    "pI": 7.59,
    "pK1": 1.82,
    "pK2": 9.17,
    "pKR": 6.0,
    "netCharge74": 0.1,
    "sideChainFormula": "-CH2-咪唑五圓環 (Imidazole)",
    "sideChainGroup": "咪唑環 (Imidazole ring, 含2個N)",
    "chiralCenters": 1,
    "absorption": "211 nm (紫外微弱)",
    "mnemonicCode": "H 代表 Histidine。側鏈為含 2 個氮原子的咪唑環（形狀像個小房子 House -> H）。",
    "mnemonicFormula": "側鏈咪唑環（Imidazole）包含兩個氮原子，pKR 約為 6.0。",
    "examNotes": [
      "⭐【生理 pH 最佳緩衝劑 (pKR ≈ 6.0)】：側鏈咪唑環 pKR = 6.00，在生理 pH (7.4) 下，解離狀態與質子化狀態比例約為 4:1，既能作為質子供體也能作為質子受體，是酵素活性中心最完美的酸鹼催化者！",
      "⭐【血紅蛋白結合氧氣關鍵殘基】：血紅素（Hemoglobin）中的近端組胺酸（Proximal His F8，與 Fe2+ 軸向配位）與遠端組胺酸（Distal His E7，防止一氧化碳中毒並穩定 O2）是呼吸生理學必考核心！",
      "⭐【過敏介質組織胺前驅物】：經組胺酸脫羧酶催化脫去羧基後生成組織胺（Histamine），引起毛細血管擴張與平滑肌收縮。"
    ],
    "functions": "酵素活性中心質子傳遞酸鹼催化、血紅蛋白氧氣配位調控、過敏反應組織胺前體。",
    "tags": [
      "必需胺基酸",
      "帶正電/鹼性",
      "咪唑環含2個N",
      "pKR 6.0生理緩衝",
      "血紅蛋白配位"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 122.7,113.2 L 125.4,95.0 L 128.8,95.9 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 134.9,78.6 L 128.1,76.9 L 125.4,95.0 L 128.8,95.9 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 122.7,113.2 L 156.0,145.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 156.0,145.5 L 200.7,132.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 200.7,132.7 L 237.3,161.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 209.0,130.3 L 237.6,152.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 237.3,161.3 L 253.2,150.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 253.2,150.5 L 269.2,139.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 273.4,127.3 L 268.2,109.0' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 268.2,109.0 L 263.0,90.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 263.0,90.7 L 243.1,90.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 243.1,90.0 L 223.1,89.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 257.7,97.5 L 240.3,96.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 240.3,96.9 L 222.9,96.3' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-1 atom-8' d='M 122.7,113.2 L 78.0,125.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 75.1,123.1 L 70.3,142.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 70.3,142.6 L 65.4,162.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 81.9,124.8 L 77.0,144.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 77.0,144.2 L 72.2,163.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-8 atom-10' d='M 78.0,125.9 L 65.1,113.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-8 atom-10' d='M 65.1,113.5 L 52.2,101.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-7 atom-3' d='M 213.6,97.2 L 207.2,114.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-7 atom-3' d='M 207.2,114.9 L 200.7,132.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 124.3,114.8 L 122.7,113.2 L 120.4,113.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 154.4,143.8 L 156.0,145.5 L 158.3,144.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 235.4,159.9 L 237.3,161.3 L 238.1,160.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 263.3,91.6 L 263.0,90.7 L 262.0,90.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 80.2,125.3 L 78.0,125.9 L 77.4,125.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 131.0 61.6\nL 135.3 68.5\nQ 135.7 69.2, 136.4 70.4\nQ 137.1 71.7, 137.2 71.8\nL 137.2 61.6\nL 138.9 61.6\nL 138.9 74.7\nL 137.1 74.7\nL 132.5 67.1\nQ 131.9 66.2, 131.4 65.2\nQ 130.8 64.2, 130.6 63.8\nL 130.6 74.7\nL 128.9 74.7\nL 128.9 61.6\nL 131.0 61.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 141.4 61.6\nL 143.2 61.6\nL 143.2 67.1\nL 149.9 67.1\nL 149.9 61.6\nL 151.7 61.6\nL 151.7 74.7\nL 149.9 74.7\nL 149.9 68.6\nL 143.2 68.6\nL 143.2 74.7\nL 141.4 74.7\nL 141.4 61.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 154.3 74.2\nQ 154.6 73.4, 155.4 73.0\nQ 156.1 72.5, 157.2 72.5\nQ 158.5 72.5, 159.2 73.2\nQ 160.0 73.9, 160.0 75.2\nQ 160.0 76.5, 159.0 77.7\nQ 158.1 78.9, 156.1 80.3\nL 160.1 80.3\nL 160.1 81.3\nL 154.3 81.3\nL 154.3 80.5\nQ 155.9 79.3, 156.8 78.4\nQ 157.8 77.6, 158.3 76.8\nQ 158.7 76.0, 158.7 75.2\nQ 158.7 74.4, 158.3 73.9\nQ 157.9 73.5, 157.2 73.5\nQ 156.5 73.5, 156.0 73.8\nQ 155.5 74.0, 155.2 74.7\nL 154.3 74.2\n' fill='#0000FF'/>\n<path class='atom-5' d='M 272.9 128.8\nL 277.2 135.8\nQ 277.6 136.4, 278.3 137.7\nQ 279.0 138.9, 279.0 139.0\nL 279.0 128.8\nL 280.8 128.8\nL 280.8 141.9\nL 279.0 141.9\nL 274.3 134.3\nQ 273.8 133.4, 273.2 132.4\nQ 272.7 131.4, 272.5 131.1\nL 272.5 141.9\nL 270.8 141.9\nL 270.8 128.8\nL 272.9 128.8\n' fill='#0000FF'/>\n<path class='atom-5' d='M 283.3 128.8\nL 285.1 128.8\nL 285.1 134.4\nL 291.8 134.4\nL 291.8 128.8\nL 293.6 128.8\nL 293.6 141.9\nL 291.8 141.9\nL 291.8 135.9\nL 285.1 135.9\nL 285.1 141.9\nL 283.3 141.9\nL 283.3 128.8\n' fill='#0000FF'/>\n<path class='atom-7' d='M 213.7 82.5\nL 218.0 89.5\nQ 218.4 90.1, 219.1 91.4\nQ 219.8 92.6, 219.8 92.7\nL 219.8 82.5\nL 221.6 82.5\nL 221.6 95.6\nL 219.8 95.6\nL 215.2 88.0\nQ 214.6 87.1, 214.0 86.1\nQ 213.5 85.1, 213.3 84.8\nL 213.3 95.6\nL 211.6 95.6\nL 211.6 82.5\nL 213.7 82.5\n' fill='#0000FF'/>\n<path class='atom-9' d='M 60.7 171.0\nQ 60.7 167.9, 62.3 166.1\nQ 63.8 164.3, 66.7 164.3\nQ 69.7 164.3, 71.2 166.1\nQ 72.8 167.9, 72.8 171.0\nQ 72.8 174.2, 71.2 176.0\nQ 69.6 177.8, 66.7 177.8\nQ 63.8 177.8, 62.3 176.0\nQ 60.7 174.2, 60.7 171.0\nM 66.7 176.4\nQ 68.7 176.4, 69.8 175.0\nQ 70.9 173.7, 70.9 171.0\nQ 70.9 168.4, 69.8 167.1\nQ 68.7 165.8, 66.7 165.8\nQ 64.7 165.8, 63.6 167.1\nQ 62.6 168.4, 62.6 171.0\nQ 62.6 173.7, 63.6 175.0\nQ 64.7 176.4, 66.7 176.4\n' fill='#FF0000'/>\n<path class='atom-10' d='M 25.6 87.2\nL 27.4 87.2\nL 27.4 92.8\nL 34.1 92.8\nL 34.1 87.2\nL 35.9 87.2\nL 35.9 100.3\nL 34.1 100.3\nL 34.1 94.2\nL 27.4 94.2\nL 27.4 100.3\nL 25.6 100.3\nL 25.6 87.2\n' fill='#FF0000'/>\n<path class='atom-10' d='M 38.6 93.7\nQ 38.6 90.5, 40.1 88.8\nQ 41.7 87.0, 44.6 87.0\nQ 47.5 87.0, 49.1 88.8\nQ 50.7 90.5, 50.7 93.7\nQ 50.7 96.9, 49.1 98.7\nQ 47.5 100.5, 44.6 100.5\nQ 41.7 100.5, 40.1 98.7\nQ 38.6 96.9, 38.6 93.7\nM 44.6 99.0\nQ 46.6 99.0, 47.7 97.7\nQ 48.8 96.3, 48.8 93.7\nQ 48.8 91.1, 47.7 89.8\nQ 46.6 88.5, 44.6 88.5\nQ 42.6 88.5, 41.5 89.8\nQ 40.4 91.1, 40.4 93.7\nQ 40.4 96.4, 41.5 97.7\nQ 42.6 99.0, 44.6 99.0\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-1 atom-1 atom-2' d='M 125.0,109.1 L 155.4,138.5 L 152.1,151.6 L 116.9,117.5 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 193.2,127.7 L 197.6,132.5 L 196.4,138.9 L 152.1,151.6 L 155.4,138.5 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 204.6,130.5 L 233.8,153.4 L 233.3,167.8 L 196.4,138.9 L 197.6,132.5 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-10 atom-3 atom-7' d='M 209.2,83.6 L 217.3,95.6 L 204.6,130.5 L 197.6,132.5 L 193.2,127.7 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 264.6,132.6 L 278.2,137.6 L 233.3,167.8 L 233.8,153.4 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-5 atom-6' d='M 263.3,85.5 L 278.2,137.6 L 264.6,132.6 L 254.4,96.9 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 209.2,83.6 L 263.3,85.5 L 254.4,96.9 L 217.3,95.6 Z' style='fill:#3B82F6;fill-rule:evenodd;fill-opacity:1;stroke:#3B82F6;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='153.8' cy='145.0' rx='9.1' ry='9.1' class='atom-2'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='197.6' cy='132.5' rx='9.1' ry='9.1' class='atom-3'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='233.6' cy='160.6' rx='9.1' ry='9.1' class='atom-4'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='277.7' cy='135.1' rx='15.9' ry='9.1' class='atom-5'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='258.9' cy='91.2' rx='9.1' ry='9.1' class='atom-6'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='213.3' cy='89.6' rx='9.1' ry='9.1' class='atom-7'  style='fill:#3B82F6;fill-rule:evenodd;stroke:#3B82F6;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 121.0,113.3 L 123.7,95.5 L 127.0,96.3 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 133.0,79.3 L 126.4,77.7 L 123.7,95.5 L 127.0,96.3 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 121.0,113.3 L 153.8,145.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 153.8,145.0 L 197.6,132.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 197.6,132.5 L 233.6,160.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 205.8,130.1 L 233.9,152.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 233.6,160.6 L 265.0,139.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-5 atom-6' d='M 269.2,127.1 L 258.9,91.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 258.9,91.2 L 219.7,89.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 253.7,97.9 L 219.4,96.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-1 atom-8' d='M 121.0,113.3 L 77.1,125.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 74.3,123.1 L 69.5,142.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 69.5,142.2 L 64.7,161.2' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 80.9,124.8 L 76.1,143.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-8 atom-9' d='M 76.1,143.8 L 71.4,162.9' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-8 atom-10' d='M 77.1,125.8 L 64.4,113.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-9 atom-8 atom-10' d='M 64.4,113.6 L 51.7,101.3' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-10 atom-7 atom-3' d='M 210.4,97.6 L 197.6,132.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 122.6,114.9 L 121.0,113.3 L 118.8,113.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 152.1,143.4 L 153.8,145.0 L 156.0,144.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 231.8,159.2 L 233.6,160.6 L 235.2,159.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 259.4,93.0 L 258.9,91.2 L 256.9,91.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 79.3,125.2 L 77.1,125.8 L 76.5,125.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 129.2 62.6\nL 133.4 69.4\nQ 133.8 70.1, 134.5 71.3\nQ 135.2 72.5, 135.2 72.6\nL 135.2 62.6\nL 136.9 62.6\nL 136.9 75.5\nL 135.2 75.5\nL 130.6 68.0\nQ 130.1 67.1, 129.5 66.1\nQ 129.0 65.1, 128.8 64.8\nL 128.8 75.5\nL 127.1 75.5\nL 127.1 62.6\nL 129.2 62.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 139.4 62.6\nL 141.2 62.6\nL 141.2 68.1\nL 147.8 68.1\nL 147.8 62.6\nL 149.5 62.6\nL 149.5 75.5\nL 147.8 75.5\nL 147.8 69.5\nL 141.2 69.5\nL 141.2 75.5\nL 139.4 75.5\nL 139.4 62.6\n' fill='#0000FF'/>\n<path class='atom-0' d='M 152.1 75.0\nQ 152.4 74.2, 153.1 73.8\nQ 153.9 73.3, 154.9 73.3\nQ 156.2 73.3, 156.9 74.0\nQ 157.6 74.7, 157.6 76.0\nQ 157.6 77.2, 156.7 78.4\nQ 155.8 79.6, 153.8 81.0\nL 157.8 81.0\nL 157.8 81.9\nL 152.0 81.9\nL 152.0 81.1\nQ 153.6 80.0, 154.6 79.2\nQ 155.5 78.3, 156.0 77.6\nQ 156.4 76.8, 156.4 76.0\nQ 156.4 75.2, 156.0 74.7\nQ 155.6 74.3, 154.9 74.3\nQ 154.2 74.3, 153.8 74.6\nQ 153.3 74.8, 153.0 75.5\nL 152.1 75.0\n' fill='#0000FF'/>\n<path class='atom-5' d='M 268.6 128.6\nL 272.8 135.5\nQ 273.2 136.2, 273.9 137.4\nQ 274.6 138.6, 274.6 138.7\nL 274.6 128.6\nL 276.3 128.6\nL 276.3 141.6\nL 274.6 141.6\nL 270.0 134.1\nQ 269.5 133.2, 268.9 132.2\nQ 268.4 131.2, 268.2 130.9\nL 268.2 141.6\nL 266.5 141.6\nL 266.5 128.6\nL 268.6 128.6\n' fill='#000000'/>\n<path class='atom-5' d='M 278.8 128.6\nL 280.6 128.6\nL 280.6 134.1\nL 287.2 134.1\nL 287.2 128.6\nL 289.0 128.6\nL 289.0 141.6\nL 287.2 141.6\nL 287.2 135.6\nL 280.6 135.6\nL 280.6 141.6\nL 278.8 141.6\nL 278.8 128.6\n' fill='#000000'/>\n<path class='atom-7' d='M 210.4 83.1\nL 214.7 90.0\nQ 215.1 90.7, 215.8 91.9\nQ 216.4 93.1, 216.5 93.2\nL 216.5 83.1\nL 218.2 83.1\nL 218.2 96.1\nL 216.4 96.1\nL 211.9 88.6\nQ 211.3 87.7, 210.8 86.7\nQ 210.2 85.7, 210.1 85.4\nL 210.1 96.1\nL 208.4 96.1\nL 208.4 83.1\nL 210.4 83.1\n' fill='#000000'/>\n<path class='atom-9' d='M 60.1 170.1\nQ 60.1 167.0, 61.6 165.3\nQ 63.2 163.6, 66.0 163.6\nQ 68.9 163.6, 70.4 165.3\nQ 72.0 167.0, 72.0 170.1\nQ 72.0 173.3, 70.4 175.1\nQ 68.9 176.8, 66.0 176.8\nQ 63.2 176.8, 61.6 175.1\nQ 60.1 173.3, 60.1 170.1\nM 66.0 175.4\nQ 68.0 175.4, 69.1 174.1\nQ 70.1 172.7, 70.1 170.1\nQ 70.1 167.6, 69.1 166.3\nQ 68.0 165.0, 66.0 165.0\nQ 64.1 165.0, 63.0 166.3\nQ 61.9 167.6, 61.9 170.1\nQ 61.9 172.8, 63.0 174.1\nQ 64.1 175.4, 66.0 175.4\n' fill='#FF0000'/>\n<path class='atom-10' d='M 25.6 87.7\nL 27.4 87.7\nL 27.4 93.2\nL 34.0 93.2\nL 34.0 87.7\nL 35.7 87.7\nL 35.7 100.6\nL 34.0 100.6\nL 34.0 94.7\nL 27.4 94.7\nL 27.4 100.6\nL 25.6 100.6\nL 25.6 87.7\n' fill='#FF0000'/>\n<path class='atom-10' d='M 38.4 94.2\nQ 38.4 91.0, 39.9 89.3\nQ 41.4 87.6, 44.3 87.6\nQ 47.2 87.6, 48.7 89.3\nQ 50.2 91.0, 50.2 94.2\nQ 50.2 97.3, 48.7 99.1\nQ 47.1 100.9, 44.3 100.9\nQ 41.4 100.9, 39.9 99.1\nQ 38.4 97.3, 38.4 94.2\nM 44.3 99.4\nQ 46.3 99.4, 47.3 98.1\nQ 48.4 96.7, 48.4 94.2\nQ 48.4 91.6, 47.3 90.3\nQ 46.3 89.0, 44.3 89.0\nQ 42.3 89.0, 41.2 90.3\nQ 40.2 91.6, 40.2 94.2\nQ 40.2 96.8, 41.2 98.1\nQ 42.3 99.4, 44.3 99.4\n' fill='#FF0000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -2.6712,
          "y": -1.1141,
          "z": -0.6347,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -1.4383,
          "y": -0.5827,
          "z": 0.0039,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 2,
          "sym": "C",
          "x": -0.2385,
          "y": -0.6382,
          "z": -0.9524,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 1.0414,
          "y": -0.2636,
          "z": -0.2885,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 1.7622,
          "y": 0.9075,
          "z": -0.384,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "N",
          "x": 2.8472,
          "y": 0.729,
          "z": 0.4282,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": 2.7487,
          "y": -0.5175,
          "z": 0.9764,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "N",
          "x": 1.6699,
          "y": -1.1407,
          "z": 0.5623,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "C",
          "x": -1.6898,
          "y": 0.8685,
          "z": 0.4132,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 9,
          "sym": "O",
          "x": -1.8768,
          "y": 1.8095,
          "z": -0.3463,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 10,
          "sym": "O",
          "x": -1.7313,
          "y": 1.0534,
          "z": 1.7481,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -2.4844,
          "y": -2.0544,
          "z": -0.9802,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -2.8872,
          "y": -0.5418,
          "z": -1.4528,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 13,
          "sym": "H",
          "x": -1.2369,
          "y": -1.1765,
          "z": 0.9032,
          "isBackbone": true,
          "isRGroup": false
        },
        {
          "idx": 14,
          "sym": "H",
          "x": -0.1301,
          "y": -1.6566,
          "z": -1.3478,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -0.4043,
          "y": 0.015,
          "z": -1.8191,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": 1.5989,
          "y": 1.8211,
          "z": -0.9389,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 3.5896,
          "y": 1.3936,
          "z": 0.5971,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": 3.4855,
          "y": -0.9121,
          "z": 1.6633,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 19,
          "sym": "H",
          "x": -1.9546,
          "y": 2.0006,
          "z": 1.8489,
          "isBackbone": true,
          "isRGroup": false
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "AROMATIC"
        },
        {
          "source": 4,
          "target": 5,
          "type": "AROMATIC"
        },
        {
          "source": 5,
          "target": 6,
          "type": "AROMATIC"
        },
        {
          "source": 6,
          "target": 7,
          "type": "AROMATIC"
        },
        {
          "source": 1,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 9,
          "type": "DOUBLE"
        },
        {
          "source": 8,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 3,
          "type": "AROMATIC"
        },
        {
          "source": 0,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 18,
          "type": "SINGLE"
        },
        {
          "source": 10,
          "target": 19,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "asp",
    "nameEn": "Aspartate (Aspartic acid)",
    "nameZh": "天門冬胺酸",
    "code3": "Asp",
    "code1": "D",
    "category": "帶負電側鏈 (酸性)",
    "categoryEn": "Negatively charged R groups",
    "categoryKey": "negative",
    "categoryColor": "#ef4444",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "N[C@@H](CC(=O)O)C(=O)O",
    "formula": "C4H7NO4",
    "mw": 133.1,
    "pI": 2.77,
    "pK1": 1.88,
    "pK2": 9.6,
    "pKR": 3.65,
    "netCharge74": -1,
    "sideChainFormula": "-CH2-COO-",
    "sideChainGroup": "β-羧基 (Carboxylate group, 4個碳)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "D 代表 asparDate（音近 D，且在字母表中緊隨在 ABC 之後的第一個酸性胺基酸）。",
    "mnemonicFormula": "總共有 4 個碳（骨架 2 碳 + 側鏈 2 碳），側鏈為 -CH2-COOH。生理 pH 下帶 -1 負電。",
    "examNotes": [
      "⭐【帶負電酸性 (pKR = 3.65)】：側鏈 $\beta$-羧基在生理 pH (7.4) 下幾乎 100% 解離為 -COO⁻，淨電荷為 -1！",
      "⭐【蘋果酸-天門冬胺酸穿梭 (Malate-Aspartate Shuttle)】：心臟與肝臟細胞將胞質 NADH 的還原當量穿透粒線體內膜的關鍵載體，產生約 2.5 個 ATP（相較甘油磷酸穿梭更高產）。",
      "⭐【尿素循環第二個氮源】：在尿素循環中，Asp 提供生成尿素分子中的第二個氮原子（與瓜胺酸縮合生成精胺酸琥珀酸）！"
    ],
    "functions": "粒線體穿梭運送 NADH、尿素循環氮原子提供者、合成嘧啶與天門冬醯胺原料。",
    "tags": [
      "帶負電/酸性",
      "4個碳原子",
      "穿梭機制 Shuttle",
      "尿素循環氮源"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 140.4,128.9 L 139.7,129.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 141.4,132.7 L 140.0,132.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 142.4,136.4 L 140.3,136.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.4,140.1 L 140.6,140.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.5,143.9 L 140.9,144.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.5,147.6 L 141.2,148.4' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.5,151.3 L 141.5,152.2' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 147.5,155.1 L 141.8,156.1' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 148.6,158.8 L 142.1,159.9' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.6,162.6 L 142.4,163.8' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.6,166.3 L 142.7,167.7' style='fill:none;fill-rule:evenodd;stroke:#0000FF;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 139.4,125.2 L 180.6,90.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 180.6,90.7 L 231.1,109.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 226.7,107.6 L 230.7,130.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 230.7,130.5 L 234.7,153.4' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 234.7,106.2 L 238.6,129.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 238.6,129.1 L 242.6,152.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 231.1,109.2 L 247.3,95.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 247.3,95.6 L 263.6,82.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 139.4,125.2 L 88.9,106.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 93.2,108.3 L 89.3,85.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 89.3,85.5 L 85.3,62.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 85.3,109.7 L 81.3,86.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 81.3,86.9 L 77.4,64.1' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 88.9,106.7 L 72.6,120.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 72.6,120.3 L 56.4,133.8' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 141.4,123.5 L 139.4,125.2 L 136.8,124.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 178.5,92.4 L 180.6,90.7 L 183.1,91.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 228.6,108.3 L 231.1,109.2 L 231.9,108.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 91.4,107.6 L 88.9,106.7 L 88.1,107.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 145.2 170.5\nL 150.2 178.6\nQ 150.7 179.4, 151.5 180.8\nQ 152.3 182.3, 152.3 182.4\nL 152.3 170.5\nL 154.4 170.5\nL 154.4 185.8\nL 152.3 185.8\nL 146.9 176.9\nQ 146.3 175.9, 145.6 174.7\nQ 145.0 173.5, 144.8 173.2\nL 144.8 185.8\nL 142.8 185.8\nL 142.8 170.5\nL 145.2 170.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 157.3 170.5\nL 159.3 170.5\nL 159.3 177.0\nL 167.1 177.0\nL 167.1 170.5\nL 169.2 170.5\nL 169.2 185.8\nL 167.1 185.8\nL 167.1 178.7\nL 159.3 178.7\nL 159.3 185.8\nL 157.3 185.8\nL 157.3 170.5\n' fill='#0000FF'/>\n<path class='atom-0' d='M 172.2 185.2\nQ 172.5 184.3, 173.4 183.7\nQ 174.3 183.2, 175.5 183.2\nQ 177.0 183.2, 177.9 184.0\nQ 178.7 184.8, 178.7 186.3\nQ 178.7 187.8, 177.6 189.2\nQ 176.5 190.6, 174.3 192.2\nL 178.9 192.2\nL 178.9 193.4\nL 172.1 193.4\nL 172.1 192.4\nQ 174.0 191.1, 175.1 190.1\nQ 176.2 189.1, 176.8 188.2\nQ 177.3 187.3, 177.3 186.4\nQ 177.3 185.4, 176.8 184.9\nQ 176.3 184.3, 175.5 184.3\nQ 174.7 184.3, 174.2 184.7\nQ 173.6 185.0, 173.2 185.7\nL 172.2 185.2\n' fill='#0000FF'/>\n<path class='atom-4' d='M 233.3 162.2\nQ 233.3 158.5, 235.1 156.5\nQ 236.9 154.5, 240.3 154.5\nQ 243.7 154.5, 245.5 156.5\nQ 247.3 158.5, 247.3 162.2\nQ 247.3 165.9, 245.5 168.0\nQ 243.6 170.1, 240.3 170.1\nQ 237.0 170.1, 235.1 168.0\nQ 233.3 165.9, 233.3 162.2\nM 240.3 168.4\nQ 242.6 168.4, 243.9 166.8\nQ 245.1 165.2, 245.1 162.2\nQ 245.1 159.2, 243.9 157.7\nQ 242.6 156.2, 240.3 156.2\nQ 238.0 156.2, 236.7 157.7\nQ 235.5 159.2, 235.5 162.2\nQ 235.5 165.3, 236.7 166.8\nQ 238.0 168.4, 240.3 168.4\n' fill='#FF0000'/>\n<path class='atom-5' d='M 265.3 74.8\nQ 265.3 71.1, 267.1 69.1\nQ 269.0 67.0, 272.3 67.0\nQ 275.7 67.0, 277.5 69.1\nQ 279.3 71.1, 279.3 74.8\nQ 279.3 78.5, 277.5 80.6\nQ 275.7 82.7, 272.3 82.7\nQ 269.0 82.7, 267.1 80.6\nQ 265.3 78.5, 265.3 74.8\nM 272.3 80.9\nQ 274.7 80.9, 275.9 79.4\nQ 277.2 77.8, 277.2 74.8\nQ 277.2 71.8, 275.9 70.3\nQ 274.7 68.7, 272.3 68.7\nQ 270.0 68.7, 268.7 70.2\nQ 267.5 71.8, 267.5 74.8\nQ 267.5 77.8, 268.7 79.4\nQ 270.0 80.9, 272.3 80.9\n' fill='#FF0000'/>\n<path class='atom-5' d='M 281.7 67.2\nL 283.8 67.2\nL 283.8 73.7\nL 291.5 73.7\nL 291.5 67.2\nL 293.6 67.2\nL 293.6 82.4\nL 291.5 82.4\nL 291.5 75.4\nL 283.8 75.4\nL 283.8 82.4\nL 281.7 82.4\nL 281.7 67.2\n' fill='#FF0000'/>\n<path class='atom-7' d='M 72.7 53.8\nQ 72.7 50.1, 74.5 48.1\nQ 76.3 46.0, 79.6 46.0\nQ 83.0 46.0, 84.8 48.1\nQ 86.6 50.1, 86.6 53.8\nQ 86.6 57.5, 84.8 59.6\nQ 83.0 61.7, 79.6 61.7\nQ 76.3 61.7, 74.5 59.6\nQ 72.7 57.5, 72.7 53.8\nM 79.6 59.9\nQ 82.0 59.9, 83.2 58.4\nQ 84.5 56.8, 84.5 53.8\nQ 84.5 50.8, 83.2 49.3\nQ 82.0 47.8, 79.6 47.8\nQ 77.3 47.8, 76.1 49.3\nQ 74.8 50.8, 74.8 53.8\nQ 74.8 56.9, 76.1 58.4\nQ 77.3 59.9, 79.6 59.9\n' fill='#FF0000'/>\n<path class='atom-8' d='M 25.6 133.6\nL 27.7 133.6\nL 27.7 140.1\nL 35.4 140.1\nL 35.4 133.6\nL 37.5 133.6\nL 37.5 148.9\nL 35.4 148.9\nL 35.4 141.8\nL 27.7 141.8\nL 27.7 148.9\nL 25.6 148.9\nL 25.6 133.6\n' fill='#FF0000'/>\n<path class='atom-8' d='M 40.6 141.2\nQ 40.6 137.6, 42.4 135.5\nQ 44.2 133.5, 47.6 133.5\nQ 51.0 133.5, 52.8 135.5\nQ 54.6 137.6, 54.6 141.2\nQ 54.6 144.9, 52.8 147.0\nQ 51.0 149.1, 47.6 149.1\nQ 44.3 149.1, 42.4 147.0\nQ 40.6 144.9, 40.6 141.2\nM 47.6 147.4\nQ 49.9 147.4, 51.2 145.8\nQ 52.5 144.3, 52.5 141.2\nQ 52.5 138.2, 51.2 136.7\nQ 49.9 135.2, 47.6 135.2\nQ 45.3 135.2, 44.0 136.7\nQ 42.8 138.2, 42.8 141.2\nQ 42.8 144.3, 44.0 145.8\nQ 45.3 147.4, 47.6 147.4\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-0 atom-1' d='M 140.3,124.2 L 147.4,126.9 L 155.6,173.8 L 142.6,176.1 L 134.4,129.1 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 178.5,83.7 L 181.1,98.7 L 147.4,126.9 L 140.3,124.2 L 139.0,116.7 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-1 atom-6' d='M 97.8,101.7 L 139.0,116.7 L 140.3,124.2 L 134.4,129.1 L 93.3,114.0 L 91.9,106.5 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 178.5,83.7 L 226.8,101.4 L 228.1,108.9 L 222.3,113.8 L 181.1,98.7 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 228.1,108.9 L 235.3,111.5 L 243.5,158.5 L 230.5,160.8 L 222.3,113.8 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-3 atom-5' d='M 263.4,70.9 L 271.9,81.0 L 235.3,111.5 L 228.1,108.9 L 226.8,101.4 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-6 atom-7' d='M 89.6,54.7 L 97.8,101.7 L 91.9,106.5 L 84.8,103.9 L 76.6,56.9 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-7 atom-6 atom-8' d='M 84.8,103.9 L 91.9,106.5 L 93.3,114.0 L 56.7,144.6 L 48.2,134.5 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='160.9' cy='178.6' rx='24.4' ry='15.5' class='atom-0'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='140.3' cy='124.2' rx='10.3' ry='10.3' class='atom-1'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='179.8' cy='91.2' rx='10.3' ry='10.3' class='atom-2'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='228.1' cy='108.9' rx='10.3' ry='10.3' class='atom-3'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='237.0' cy='159.8' rx='10.3' ry='10.6' class='atom-4'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='274.5' cy='76.0' rx='19.1' ry='10.6' class='atom-5'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='91.9' cy='106.5' rx='10.3' ry='10.3' class='atom-6'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='83.1' cy='55.9' rx='10.3' ry='10.6' class='atom-7'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='45.2' cy='139.7' rx='19.6' ry='10.6' class='atom-8'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 141.3,127.8 L 140.6,127.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 142.2,131.4 L 140.9,131.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 143.2,135.0 L 141.1,135.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 144.2,138.5 L 141.4,139.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 145.2,142.1 L 141.7,142.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 146.2,145.7 L 142.0,146.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 147.1,149.3 L 142.3,150.1' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 148.1,152.9 L 142.6,153.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 149.1,156.4 L 142.9,157.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 150.1,160.0 L 143.2,161.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 151.1,163.6 L 143.5,164.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:1.2px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-1 atom-1 atom-2' d='M 140.3,124.2 L 179.8,91.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 179.8,91.2 L 228.1,108.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 223.9,107.4 L 231.6,151.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 231.5,106.1 L 239.2,149.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-3 atom-5' d='M 228.1,108.9 L 259.2,82.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-1 atom-6' d='M 140.3,124.2 L 91.9,106.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 96.1,108.1 L 88.5,64.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-6 atom-7' d='M 88.5,109.4 L 80.9,65.8' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-6 atom-8' d='M 91.9,106.5 L 60.8,132.5' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 142.3,122.6 L 140.3,124.2 L 137.9,123.3' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 177.8,92.9 L 179.8,91.2 L 182.2,92.1' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 225.7,108.0 L 228.1,108.9 L 229.7,107.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 94.4,107.4 L 91.9,106.5 L 90.4,107.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 145.9 167.7\nL 150.7 175.4\nQ 151.2 176.1, 151.9 177.5\nQ 152.7 178.9, 152.7 179.0\nL 152.7 167.7\nL 154.7 167.7\nL 154.7 182.2\nL 152.7 182.2\nL 147.5 173.8\nQ 146.9 172.8, 146.3 171.7\nQ 145.7 170.5, 145.5 170.2\nL 145.5 182.2\nL 143.6 182.2\nL 143.6 167.7\nL 145.9 167.7\n' fill='#000000'/>\n<path class='atom-0' d='M 157.4 167.7\nL 159.4 167.7\nL 159.4 173.9\nL 166.9 173.9\nL 166.9 167.7\nL 168.8 167.7\nL 168.8 182.2\nL 166.9 182.2\nL 166.9 175.5\nL 159.4 175.5\nL 159.4 182.2\nL 157.4 182.2\nL 157.4 167.7\n' fill='#000000'/>\n<path class='atom-0' d='M 171.7 181.7\nQ 172.1 180.8, 172.9 180.3\nQ 173.7 179.8, 174.9 179.8\nQ 176.4 179.8, 177.2 180.6\nQ 178.0 181.4, 178.0 182.8\nQ 178.0 184.2, 176.9 185.5\nQ 175.9 186.9, 173.7 188.4\nL 178.2 188.4\nL 178.2 189.5\nL 171.7 189.5\nL 171.7 188.6\nQ 173.5 187.3, 174.5 186.4\nQ 175.6 185.4, 176.1 184.6\nQ 176.6 183.7, 176.6 182.8\nQ 176.6 181.9, 176.2 181.4\nQ 175.7 180.9, 174.9 180.9\nQ 174.1 180.9, 173.6 181.2\nQ 173.1 181.5, 172.7 182.2\nL 171.7 181.7\n' fill='#000000'/>\n<path class='atom-4' d='M 230.3 159.7\nQ 230.3 156.2, 232.0 154.2\nQ 233.7 152.3, 237.0 152.3\nQ 240.2 152.3, 241.9 154.2\nQ 243.7 156.2, 243.7 159.7\nQ 243.7 163.2, 241.9 165.2\nQ 240.2 167.2, 237.0 167.2\nQ 233.8 167.2, 232.0 165.2\nQ 230.3 163.2, 230.3 159.7\nM 237.0 165.6\nQ 239.2 165.6, 240.4 164.1\nQ 241.6 162.6, 241.6 159.7\nQ 241.6 156.8, 240.4 155.4\nQ 239.2 153.9, 237.0 153.9\nQ 234.7 153.9, 233.5 155.4\nQ 232.3 156.8, 232.3 159.7\nQ 232.3 162.6, 233.5 164.1\nQ 234.7 165.6, 237.0 165.6\n' fill='#000000'/>\n<path class='atom-5' d='M 260.9 76.0\nQ 260.9 72.5, 262.7 70.5\nQ 264.4 68.5, 267.6 68.5\nQ 270.9 68.5, 272.6 70.5\nQ 274.3 72.5, 274.3 76.0\nQ 274.3 79.5, 272.6 81.5\nQ 270.8 83.5, 267.6 83.5\nQ 264.4 83.5, 262.7 81.5\nQ 260.9 79.5, 260.9 76.0\nM 267.6 81.9\nQ 269.8 81.9, 271.0 80.4\nQ 272.3 78.9, 272.3 76.0\nQ 272.3 73.1, 271.0 71.7\nQ 269.8 70.2, 267.6 70.2\nQ 265.4 70.2, 264.2 71.6\nQ 263.0 73.1, 263.0 76.0\nQ 263.0 78.9, 264.2 80.4\nQ 265.4 81.9, 267.6 81.9\n' fill='#000000'/>\n<path class='atom-5' d='M 276.6 68.7\nL 278.6 68.7\nL 278.6 74.9\nL 286.0 74.9\nL 286.0 68.7\nL 288.0 68.7\nL 288.0 83.3\nL 286.0 83.3\nL 286.0 76.6\nL 278.6 76.6\nL 278.6 83.3\nL 276.6 83.3\nL 276.6 68.7\n' fill='#000000'/>\n<path class='atom-7' d='M 76.4 55.9\nQ 76.4 52.4, 78.1 50.4\nQ 79.9 48.4, 83.1 48.4\nQ 86.3 48.4, 88.1 50.4\nQ 89.8 52.4, 89.8 55.9\nQ 89.8 59.4, 88.0 61.4\nQ 86.3 63.4, 83.1 63.4\nQ 79.9 63.4, 78.1 61.4\nQ 76.4 59.4, 76.4 55.9\nM 83.1 61.8\nQ 85.3 61.8, 86.5 60.3\nQ 87.7 58.8, 87.7 55.9\nQ 87.7 53.0, 86.5 51.6\nQ 85.3 50.1, 83.1 50.1\nQ 80.9 50.1, 79.7 51.5\nQ 78.5 53.0, 78.5 55.9\nQ 78.5 58.8, 79.7 60.3\nQ 80.9 61.8, 83.1 61.8\n' fill='#000000'/>\n<path class='atom-8' d='M 31.4 132.3\nL 33.3 132.3\nL 33.3 138.5\nL 40.8 138.5\nL 40.8 132.3\nL 42.8 132.3\nL 42.8 146.9\nL 40.8 146.9\nL 40.8 140.2\nL 33.3 140.2\nL 33.3 146.9\nL 31.4 146.9\nL 31.4 132.3\n' fill='#000000'/>\n<path class='atom-8' d='M 45.8 139.6\nQ 45.8 136.1, 47.5 134.1\nQ 49.2 132.2, 52.4 132.2\nQ 55.7 132.2, 57.4 134.1\nQ 59.1 136.1, 59.1 139.6\nQ 59.1 143.1, 57.4 145.1\nQ 55.6 147.1, 52.4 147.1\nQ 49.2 147.1, 47.5 145.1\nQ 45.8 143.1, 45.8 139.6\nM 52.4 145.5\nQ 54.7 145.5, 55.9 144.0\nQ 57.1 142.5, 57.1 139.6\nQ 57.1 136.7, 55.9 135.3\nQ 54.7 133.8, 52.4 133.8\nQ 50.2 133.8, 49.0 135.3\nQ 47.8 136.7, 47.8 139.6\nQ 47.8 142.5, 49.0 144.0\nQ 50.2 145.5, 52.4 145.5\n' fill='#000000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -1.5335,
          "y": -1.4509,
          "z": 0.3276,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -0.4545,
          "y": -0.4458,
          "z": 0.5008,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.6318,
          "y": -0.6139,
          "z": -0.555,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 1.7517,
          "y": 0.3624,
          "z": -0.34,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "O",
          "x": 2.1148,
          "y": 1.2168,
          "z": -1.1302,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "O",
          "x": 2.3796,
          "y": 0.1938,
          "z": 0.8365,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "C",
          "x": -1.0358,
          "y": 0.9685,
          "z": 0.4102,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "O",
          "x": -0.6588,
          "y": 1.9444,
          "z": 1.0389,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "O",
          "x": -2.0062,
          "y": 1.0888,
          "z": -0.5246,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 9,
          "sym": "H",
          "x": -2.0817,
          "y": -1.1886,
          "z": -0.4961,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -1.132,
          "y": -2.3665,
          "z": 0.1358,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -0.0529,
          "y": -0.5717,
          "z": 1.5123,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": 0.2299,
          "y": -0.4458,
          "z": -1.5621,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 1.0557,
          "y": -1.6249,
          "z": -0.5414,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 3.0594,
          "y": 0.9016,
          "z": 0.8542,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": -2.2675,
          "y": 2.032,
          "z": -0.4668,
          "isBackbone": false,
          "isRGroup": true
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "DOUBLE"
        },
        {
          "source": 3,
          "target": 5,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 7,
          "type": "DOUBLE"
        },
        {
          "source": 6,
          "target": 8,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 5,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 8,
          "target": 15,
          "type": "SINGLE"
        }
      ]
    }
  },
  {
    "id": "glu",
    "nameEn": "Glutamate (Glutamic acid)",
    "nameZh": "麩胺酸",
    "code3": "Glu",
    "code1": "E",
    "category": "帶負電側鏈 (酸性)",
    "categoryEn": "Negatively charged R groups",
    "categoryKey": "negative",
    "categoryColor": "#ef4444",
    "essential": false,
    "essentialType": "非必需胺基酸",
    "smiles": "N[C@@H](CCC(=O)O)C(=O)O",
    "formula": "C5H9NO4",
    "mw": 147.13,
    "pI": 3.22,
    "pK1": 2.19,
    "pK2": 9.67,
    "pKR": 4.25,
    "netCharge74": -1,
    "sideChainFormula": "-CH2-CH2-COO-",
    "sideChainGroup": "γ-羧基 (Carboxylate group, 5個碳)",
    "chiralCenters": 1,
    "absorption": "無",
    "mnemonicCode": "E 代表 glutEmate（音同 E，排在 D 之後的五碳酸性胺基酸）。",
    "mnemonicFormula": "比 Asp 多一個 -CH2- 碳，總共有 5 個碳。單鈉鹽（MSG）即為味精提鮮成分。",
    "examNotes": [
      "⭐【帶負電酸性 (pKR = 4.25)】：側鏈 $\\gamma$-羧基在生理 pH (7.4) 下完全解離，淨電荷為 -1！",
      "⭐【中樞神經系統主要興奮性神經遞質】：大腦皮層最強的興奮性訊號物質（作用於 NMDA 與 AMPA 受體）；其脫羧產物 GABA（$\\gamma$-胺基丁酸）則是主要「抑制性」遞質！",
      "⭐【氨基酸代謝交匯十字路口】：體內所有胺基酸的轉氨反應（Transamination）幾乎都將氨基匯集給 $\u0007lpha$-酮戊二酸生成 Glu，再由肝臟麩胺酸脫氫酶進行氧化脫氨！",
      "⭐【味精 (MSG)】：麩胺酸單鈉鹽激活舌頭上的鮮味受體（T1R1/T1R3），是現代調味料鮮味來源。"
    ],
    "functions": "大腦主要興奮性神經遞質、轉氨代謝核心交會點、合成 GABA 前體、穀胱甘肽組分。",
    "tags": [
      "帶負電/酸性",
      "5個碳原子",
      "興奮性神經遞質",
      "味精 MSG",
      "轉氨基中心"
    ],
    "svgStandard": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-1 atom-0' d='M 198.6,128.7 L 201.2,146.3 L 197.8,146.5 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-0 atom-1 atom-0' d='M 197.1,164.3 L 203.7,163.9 L 201.2,146.3 L 197.8,146.5 Z' style='fill:#0000FF;fill-rule:evenodd;fill-opacity:1;stroke:#0000FF;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 198.6,128.7 L 158.8,108.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 158.8,108.4 L 121.2,132.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 121.2,132.7 L 81.4,112.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 84.9,114.1 L 83.9,94.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 83.9,94.9 L 82.9,75.6' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 78.2,114.5 L 77.2,95.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 77.2,95.2 L 76.2,76.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 81.4,112.4 L 66.3,122.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 66.3,122.2 L 51.2,132.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-1 atom-7' d='M 198.6,128.7 L 236.1,104.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 239.5,106.2 L 238.6,86.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 238.6,86.9 L 237.6,67.7' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 232.8,106.5 L 231.9,87.3' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 231.9,87.3 L 230.9,68.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 236.1,104.4 L 252.4,112.7' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 252.4,112.7 L 268.6,121.0' style='fill:none;fill-rule:evenodd;stroke:#FF0000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 196.6,127.7 L 198.6,128.7 L 200.5,127.5' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 160.8,109.4 L 158.8,108.4 L 156.9,109.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 123.1,131.5 L 121.2,132.7 L 119.3,131.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 83.4,113.4 L 81.4,112.4 L 80.7,112.9' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 234.2,105.6 L 236.1,104.4 L 236.9,104.8' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 198.1 167.0\nL 202.2 173.8\nQ 202.6 174.4, 203.3 175.6\nQ 204.0 176.8, 204.0 176.9\nL 204.0 167.0\nL 205.7 167.0\nL 205.7 179.7\nL 203.9 179.7\nL 199.5 172.4\nQ 199.0 171.5, 198.4 170.5\nQ 197.9 169.5, 197.7 169.2\nL 197.7 179.7\nL 196.1 179.7\nL 196.1 167.0\nL 198.1 167.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 208.1 167.0\nL 209.8 167.0\nL 209.8 172.4\nL 216.3 172.4\nL 216.3 167.0\nL 218.0 167.0\nL 218.0 179.7\nL 216.3 179.7\nL 216.3 173.9\nL 209.8 173.9\nL 209.8 179.7\nL 208.1 179.7\nL 208.1 167.0\n' fill='#0000FF'/>\n<path class='atom-0' d='M 220.5 179.3\nQ 220.8 178.5, 221.5 178.0\nQ 222.3 177.6, 223.3 177.6\nQ 224.5 177.6, 225.2 178.3\nQ 225.9 179.0, 225.9 180.2\nQ 225.9 181.4, 225.0 182.6\nQ 224.1 183.7, 222.2 185.1\nL 226.1 185.1\nL 226.1 186.0\nL 220.5 186.0\nL 220.5 185.2\nQ 222.0 184.1, 222.9 183.3\nQ 223.9 182.5, 224.3 181.7\nQ 224.8 181.0, 224.8 180.2\nQ 224.8 179.4, 224.4 179.0\nQ 224.0 178.5, 223.3 178.5\nQ 222.6 178.5, 222.1 178.8\nQ 221.7 179.1, 221.4 179.7\nL 220.5 179.3\n' fill='#0000FF'/>\n<path class='atom-5' d='M 73.3 67.8\nQ 73.3 64.7, 74.8 63.0\nQ 76.3 61.3, 79.1 61.3\nQ 81.9 61.3, 83.4 63.0\nQ 84.9 64.7, 84.9 67.8\nQ 84.9 70.8, 83.4 72.6\nQ 81.9 74.3, 79.1 74.3\nQ 76.3 74.3, 74.8 72.6\nQ 73.3 70.9, 73.3 67.8\nM 79.1 72.9\nQ 81.1 72.9, 82.1 71.6\nQ 83.2 70.3, 83.2 67.8\nQ 83.2 65.3, 82.1 64.0\nQ 81.1 62.8, 79.1 62.8\nQ 77.2 62.8, 76.1 64.0\nQ 75.1 65.3, 75.1 67.8\nQ 75.1 70.3, 76.1 71.6\nQ 77.2 72.9, 79.1 72.9\n' fill='#FF0000'/>\n<path class='atom-6' d='M 25.6 130.4\nL 27.3 130.4\nL 27.3 135.8\nL 33.8 135.8\nL 33.8 130.4\nL 35.5 130.4\nL 35.5 143.1\nL 33.8 143.1\nL 33.8 137.2\nL 27.3 137.2\nL 27.3 143.1\nL 25.6 143.1\nL 25.6 130.4\n' fill='#FF0000'/>\n<path class='atom-6' d='M 38.1 136.7\nQ 38.1 133.7, 39.6 132.0\nQ 41.1 130.3, 43.9 130.3\nQ 46.7 130.3, 48.2 132.0\nQ 49.7 133.7, 49.7 136.7\nQ 49.7 139.8, 48.2 141.6\nQ 46.7 143.3, 43.9 143.3\nQ 41.1 143.3, 39.6 141.6\nQ 38.1 139.8, 38.1 136.7\nM 43.9 141.9\nQ 45.8 141.9, 46.9 140.6\nQ 47.9 139.3, 47.9 136.7\nQ 47.9 134.2, 46.9 133.0\nQ 45.8 131.7, 43.9 131.7\nQ 42.0 131.7, 40.9 133.0\nQ 39.9 134.2, 39.9 136.7\nQ 39.9 139.3, 40.9 140.6\nQ 42.0 141.9, 43.9 141.9\n' fill='#FF0000'/>\n<path class='atom-8' d='M 228.0 59.8\nQ 228.0 56.8, 229.5 55.1\nQ 231.0 53.4, 233.8 53.4\nQ 236.6 53.4, 238.1 55.1\nQ 239.6 56.8, 239.6 59.8\nQ 239.6 62.9, 238.1 64.6\nQ 236.6 66.4, 233.8 66.4\nQ 231.0 66.4, 229.5 64.6\nQ 228.0 62.9, 228.0 59.8\nM 233.8 64.9\nQ 235.7 64.9, 236.8 63.6\nQ 237.8 62.3, 237.8 59.8\nQ 237.8 57.3, 236.8 56.1\nQ 235.7 54.8, 233.8 54.8\nQ 231.9 54.8, 230.8 56.0\nQ 229.8 57.3, 229.8 59.8\nQ 229.8 62.4, 230.8 63.6\nQ 231.9 64.9, 233.8 64.9\n' fill='#FF0000'/>\n<path class='atom-9' d='M 270.1 124.8\nQ 270.1 121.7, 271.6 120.0\nQ 273.1 118.3, 275.9 118.3\nQ 278.7 118.3, 280.2 120.0\nQ 281.7 121.7, 281.7 124.8\nQ 281.7 127.9, 280.2 129.6\nQ 278.7 131.3, 275.9 131.3\nQ 273.1 131.3, 271.6 129.6\nQ 270.1 127.9, 270.1 124.8\nM 275.9 129.9\nQ 277.8 129.9, 278.9 128.6\nQ 279.9 127.3, 279.9 124.8\nQ 279.9 122.3, 278.9 121.0\nQ 277.8 119.8, 275.9 119.8\nQ 274.0 119.8, 272.9 121.0\nQ 271.9 122.3, 271.9 124.8\nQ 271.9 127.3, 272.9 128.6\nQ 274.0 129.9, 275.9 129.9\n' fill='#FF0000'/>\n<path class='atom-9' d='M 283.7 118.5\nL 285.4 118.5\nL 285.4 123.9\nL 291.9 123.9\nL 291.9 118.5\nL 293.6 118.5\nL 293.6 131.1\nL 291.9 131.1\nL 291.9 125.3\nL 285.4 125.3\nL 285.4 131.1\nL 283.7 131.1\nL 283.7 118.5\n' fill='#FF0000'/>\n</svg>",
    "svgHighlighted": "<svg version='1.1' baseProfile='full'\n              xmlns='http://www.w3.org/2000/svg'\n                      xmlns:rdkit='http://www.rdkit.org/xml'\n                      xmlns:xlink='http://www.w3.org/1999/xlink'\n                  xml:space='preserve'\nwidth='320px' height='240px' viewBox='0 0 320 240'>\n<!-- END OF HEADER -->\n<path class='bond-0 atom-0 atom-1' d='M 197.3,127.8 L 202.9,130.7 L 205.0,170.6 L 194.0,171.2 L 191.9,131.3 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 158.5,101.8 L 196.9,121.4 L 197.3,127.8 L 191.9,131.3 L 159.2,114.6 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-6 atom-1 atom-7' d='M 227.8,101.5 L 233.4,104.4 L 233.8,110.7 L 202.9,130.7 L 197.3,127.8 L 196.9,121.4 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-2 atom-2 atom-3' d='M 158.5,101.8 L 159.2,114.6 L 123.0,138.0 L 122.3,125.3 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-3 atom-3 atom-4' d='M 89.6,108.6 L 122.3,125.3 L 123.0,138.0 L 84.6,118.4 L 84.3,112.0 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-4 atom-4 atom-5' d='M 87.6,68.7 L 89.6,108.6 L 84.3,112.0 L 78.6,109.1 L 76.5,69.3 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-5 atom-4 atom-6' d='M 78.6,109.1 L 84.3,112.0 L 84.6,118.4 L 51.1,140.1 L 45.1,130.9 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-7 atom-7 atom-8' d='M 236.7,61.0 L 238.8,100.9 L 233.4,104.4 L 227.8,101.5 L 225.7,61.6 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-8 atom-7 atom-9' d='M 238.8,100.9 L 274.4,119.1 L 269.3,128.9 L 233.8,110.7 L 233.4,104.4 Z' style='fill:#EF4444;fill-rule:evenodd;fill-opacity:1;stroke:#EF4444;stroke-width:0.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<ellipse cx='209.3' cy='173.9' rx='20.5' ry='13.0' class='atom-0'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='197.3' cy='127.8' rx='8.6' ry='8.6' class='atom-1'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='158.9' cy='108.2' rx='8.6' ry='8.6' class='atom-2'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='122.7' cy='131.6' rx='8.6' ry='8.6' class='atom-3'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='84.3' cy='112.0' rx='8.6' ry='8.6' class='atom-4'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='82.1' cy='69.1' rx='8.6' ry='8.9' class='atom-5'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='42.1' cy='135.6' rx='16.5' ry='8.9' class='atom-6'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='233.4' cy='104.4' rx='8.6' ry='8.6' class='atom-7'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='231.2' cy='61.4' rx='8.6' ry='8.9' class='atom-8'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<ellipse cx='277.6' cy='124.1' rx='16.0' ry='8.9' class='atom-9'  style='fill:#EF4444;fill-rule:evenodd;stroke:#EF4444;stroke-width:1.0px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-0 atom-1 atom-0' d='M 197.3,127.8 L 202.2,161.8 L 195.8,162.1 Z' style='fill:#000000;fill-rule:evenodd;fill-opacity:1;stroke:#000000;stroke-width:0.6px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='bond-1 atom-1 atom-2' d='M 197.3,127.8 L 158.9,108.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-2 atom-2 atom-3' d='M 158.9,108.2 L 122.7,131.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-3 atom-3 atom-4' d='M 122.7,131.6 L 84.3,112.0' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 87.6,113.7 L 85.7,76.6' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-4 atom-4 atom-5' d='M 81.1,114.1 L 79.2,76.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-5 atom-4 atom-6' d='M 84.3,112.0 L 55.1,130.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-6 atom-1 atom-7' d='M 197.3,127.8 L 233.4,104.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 236.8,106.1 L 234.9,68.9' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-7 atom-7 atom-8' d='M 230.3,106.4 L 228.4,69.2' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path class='bond-8 atom-7 atom-9' d='M 233.4,104.4 L 264.8,120.4' style='fill:none;fill-rule:evenodd;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1' />\n<path d='M 195.3,126.8 L 197.3,127.8 L 199.1,126.6' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 160.8,109.2 L 158.9,108.2 L 157.0,109.4' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 124.5,130.5 L 122.7,131.6 L 120.8,130.7' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 86.2,113.0 L 84.3,112.0 L 82.8,113.0' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path d='M 231.6,105.5 L 233.4,104.4 L 235.0,105.2' style='fill:none;stroke:#000000;stroke-width:2.4px;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:10;stroke-opacity:1;' />\n<path class='atom-0' d='M 196.8 164.8\nL 200.8 171.2\nQ 201.2 171.9, 201.8 173.0\nQ 202.4 174.2, 202.5 174.3\nL 202.5 164.8\nL 204.1 164.8\nL 204.1 177.0\nL 202.4 177.0\nL 198.1 169.9\nQ 197.6 169.1, 197.1 168.1\nQ 196.6 167.2, 196.4 166.9\nL 196.4 177.0\nL 194.8 177.0\nL 194.8 164.8\nL 196.8 164.8\n' fill='#000000'/>\n<path class='atom-0' d='M 206.4 164.8\nL 208.1 164.8\nL 208.1 170.0\nL 214.3 170.0\nL 214.3 164.8\nL 216.0 164.8\nL 216.0 177.0\nL 214.3 177.0\nL 214.3 171.3\nL 208.1 171.3\nL 208.1 177.0\nL 206.4 177.0\nL 206.4 164.8\n' fill='#000000'/>\n<path class='atom-0' d='M 218.4 176.5\nQ 218.7 175.8, 219.4 175.4\nQ 220.1 174.9, 221.1 174.9\nQ 222.3 174.9, 223.0 175.6\nQ 223.7 176.3, 223.7 177.4\nQ 223.7 178.6, 222.8 179.7\nQ 221.9 180.9, 220.1 182.2\nL 223.8 182.2\nL 223.8 183.1\nL 218.4 183.1\nL 218.4 182.3\nQ 219.9 181.3, 220.8 180.5\nQ 221.7 179.7, 222.1 178.9\nQ 222.5 178.2, 222.5 177.5\nQ 222.5 176.7, 222.1 176.3\nQ 221.7 175.8, 221.1 175.8\nQ 220.4 175.8, 220.0 176.1\nQ 219.6 176.4, 219.2 176.9\nL 218.4 176.5\n' fill='#000000'/>\n<path class='atom-5' d='M 76.4 69.0\nQ 76.4 66.1, 77.9 64.4\nQ 79.3 62.8, 82.1 62.8\nQ 84.8 62.8, 86.2 64.4\nQ 87.7 66.1, 87.7 69.0\nQ 87.7 72.0, 86.2 73.7\nQ 84.7 75.3, 82.1 75.3\nQ 79.4 75.3, 77.9 73.7\nQ 76.4 72.0, 76.4 69.0\nM 82.1 74.0\nQ 83.9 74.0, 84.9 72.7\nQ 85.9 71.5, 85.9 69.0\nQ 85.9 66.6, 84.9 65.4\nQ 83.9 64.2, 82.1 64.2\nQ 80.2 64.2, 79.2 65.4\nQ 78.2 66.6, 78.2 69.0\nQ 78.2 71.5, 79.2 72.7\nQ 80.2 74.0, 82.1 74.0\n' fill='#000000'/>\n<path class='atom-6' d='M 30.4 129.5\nL 32.1 129.5\nL 32.1 134.6\nL 38.3 134.6\nL 38.3 129.5\nL 40.0 129.5\nL 40.0 141.7\nL 38.3 141.7\nL 38.3 136.0\nL 32.1 136.0\nL 32.1 141.7\nL 30.4 141.7\nL 30.4 129.5\n' fill='#000000'/>\n<path class='atom-6' d='M 42.5 135.5\nQ 42.5 132.6, 43.9 131.0\nQ 45.4 129.3, 48.1 129.3\nQ 50.8 129.3, 52.2 131.0\nQ 53.7 132.6, 53.7 135.5\nQ 53.7 138.5, 52.2 140.2\nQ 50.8 141.9, 48.1 141.9\nQ 45.4 141.9, 43.9 140.2\nQ 42.5 138.5, 42.5 135.5\nM 48.1 140.5\nQ 49.9 140.5, 50.9 139.2\nQ 52.0 138.0, 52.0 135.5\nQ 52.0 133.1, 50.9 131.9\nQ 49.9 130.7, 48.1 130.7\nQ 46.2 130.7, 45.2 131.9\nQ 44.2 133.1, 44.2 135.5\nQ 44.2 138.0, 45.2 139.2\nQ 46.2 140.5, 48.1 140.5\n' fill='#000000'/>\n<path class='atom-8' d='M 225.6 61.3\nQ 225.6 58.4, 227.1 56.8\nQ 228.5 55.1, 231.2 55.1\nQ 233.9 55.1, 235.4 56.8\nQ 236.8 58.4, 236.8 61.3\nQ 236.8 64.3, 235.4 66.0\nQ 233.9 67.7, 231.2 67.7\nQ 228.5 67.7, 227.1 66.0\nQ 225.6 64.3, 225.6 61.3\nM 231.2 66.3\nQ 233.1 66.3, 234.1 65.0\nQ 235.1 63.8, 235.1 61.3\nQ 235.1 58.9, 234.1 57.7\nQ 233.1 56.5, 231.2 56.5\nQ 229.4 56.5, 228.3 57.7\nQ 227.3 58.9, 227.3 61.3\nQ 227.3 63.8, 228.3 65.0\nQ 229.4 66.3, 231.2 66.3\n' fill='#000000'/>\n<path class='atom-9' d='M 266.2 124.0\nQ 266.2 121.1, 267.7 119.4\nQ 269.1 117.8, 271.8 117.8\nQ 274.6 117.8, 276.0 119.4\nQ 277.4 121.1, 277.4 124.0\nQ 277.4 127.0, 276.0 128.7\nQ 274.5 130.3, 271.8 130.3\nQ 269.2 130.3, 267.7 128.7\nQ 266.2 127.0, 266.2 124.0\nM 271.8 129.0\nQ 273.7 129.0, 274.7 127.7\nQ 275.7 126.5, 275.7 124.0\nQ 275.7 121.6, 274.7 120.4\nQ 273.7 119.2, 271.8 119.2\nQ 270.0 119.2, 269.0 120.4\nQ 268.0 121.6, 268.0 124.0\nQ 268.0 126.5, 269.0 127.7\nQ 270.0 129.0, 271.8 129.0\n' fill='#000000'/>\n<path class='atom-9' d='M 279.4 117.9\nL 281.0 117.9\nL 281.0 123.1\nL 287.2 123.1\nL 287.2 117.9\nL 288.9 117.9\nL 288.9 130.1\nL 287.2 130.1\nL 287.2 124.5\nL 281.0 124.5\nL 281.0 130.1\nL 279.4 130.1\nL 279.4 117.9\n' fill='#000000'/>\n</svg>",
    "model3D": {
      "atoms": [
        {
          "idx": 0,
          "sym": "N",
          "x": -1.0622,
          "y": -1.4565,
          "z": -1.2652,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 1,
          "sym": "C",
          "x": -1.1312,
          "y": -0.807,
          "z": 0.0593,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 2,
          "sym": "C",
          "x": 0.2779,
          "y": -0.433,
          "z": 0.5347,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 3,
          "sym": "C",
          "x": 1.017,
          "y": 0.5208,
          "z": -0.4048,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 4,
          "sym": "C",
          "x": 2.3213,
          "y": 0.9599,
          "z": 0.194,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 5,
          "sym": "O",
          "x": 2.6145,
          "y": 2.0951,
          "z": 0.53,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 6,
          "sym": "O",
          "x": 3.2054,
          "y": -0.0459,
          "z": 0.3305,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 7,
          "sym": "C",
          "x": -2.1037,
          "y": 0.3824,
          "z": 0.0134,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 8,
          "sym": "O",
          "x": -3.0068,
          "y": 0.5453,
          "z": -0.7946,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 9,
          "sym": "O",
          "x": -1.9496,
          "y": 1.2498,
          "z": 1.0327,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 10,
          "sym": "H",
          "x": -0.6999,
          "y": -2.4029,
          "z": -1.1622,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 11,
          "sym": "H",
          "x": -2.0134,
          "y": -1.5453,
          "z": -1.6324,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 12,
          "sym": "H",
          "x": -1.5687,
          "y": -1.5221,
          "z": 0.7667,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 13,
          "sym": "H",
          "x": 0.2248,
          "y": 0.014,
          "z": 1.5359,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 14,
          "sym": "H",
          "x": 0.8692,
          "y": -1.3509,
          "z": 0.6541,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 15,
          "sym": "H",
          "x": 1.2248,
          "y": 0.0608,
          "z": -1.377,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 16,
          "sym": "H",
          "x": 0.4219,
          "y": 1.4209,
          "z": -0.5945,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 17,
          "sym": "H",
          "x": 3.9994,
          "y": 0.3878,
          "z": 0.7075,
          "isBackbone": false,
          "isRGroup": true
        },
        {
          "idx": 18,
          "sym": "H",
          "x": -2.6406,
          "y": 1.9268,
          "z": 0.8719,
          "isBackbone": false,
          "isRGroup": true
        }
      ],
      "bonds": [
        {
          "source": 0,
          "target": 1,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 2,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 3,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 4,
          "type": "SINGLE"
        },
        {
          "source": 4,
          "target": 5,
          "type": "DOUBLE"
        },
        {
          "source": 4,
          "target": 6,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 7,
          "type": "SINGLE"
        },
        {
          "source": 7,
          "target": 8,
          "type": "DOUBLE"
        },
        {
          "source": 7,
          "target": 9,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 10,
          "type": "SINGLE"
        },
        {
          "source": 0,
          "target": 11,
          "type": "SINGLE"
        },
        {
          "source": 1,
          "target": 12,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 13,
          "type": "SINGLE"
        },
        {
          "source": 2,
          "target": 14,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 15,
          "type": "SINGLE"
        },
        {
          "source": 3,
          "target": 16,
          "type": "SINGLE"
        },
        {
          "source": 6,
          "target": 17,
          "type": "SINGLE"
        },
        {
          "source": 9,
          "target": 18,
          "type": "SINGLE"
        }
      ]
    }
  }
];
