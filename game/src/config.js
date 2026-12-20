export const PALETTE={ink:'#07111e',navy:'#102337',cyan:'#58e2e6',gold:'#ffbd67',cream:'#fff0cf',red:'#fa6a61',green:'#78edb6'};
export const AIRFIELD={x:0,y:0,z:0,heading:0,length:2100,width:180};
export const PHYSICS={mass:1240,thrust:17800,drag:.00031,lift:.000048,stall:48,maxSpeed:210,gravity:9.81,fuel:100,hull:100};
export const MISSIONS=[
 {id:'canyon',name:'Canyon Slalom',tag:'01 / LOW LEVEL',brief:'Thread eight luminous gates through the sunlit gorge. Keep your energy through the bends, then bring the Solstice home to Runway 27.',objective:'SLALOM GATES',rings:8,start:{x:-1200,y:850,z:300},wind:0.7},
 {id:'storm',name:'Storm Beacon Recon',tag:'02 / WEATHER',brief:'Scan four alpine weather beacons in turbulent crosswinds. Fuel is limited. Complete the sweep and return to the island.',objective:'BEACON SCANS',rings:4,start:{x:0,y:1700,z:2300},wind:1.9},
 {id:'approach',name:'Island Approach',tag:'03 / PRECISION',brief:'Set up an instrument approach in crosswind. Configure gear and flaps, hold the PAPI glide path, and flare over Runway 27.',objective:'RUNWAY 27',rings:0,start:{x:0,y:470,z:-3400},wind:1.35}
];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
