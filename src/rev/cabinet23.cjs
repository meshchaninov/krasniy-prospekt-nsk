{
 const location23='for(let [x,z,a] of [[41.6,85.4,1.08],[-32,-87,.85],[41,122,.55],[86,26,-1.58],[-89,19,.2]]){'
 const b23=s.indexOf(location23)
 const e23=s.indexOf('// Windblown thermal paper.',b23)
 const block23='block(0,0,1.14,.62)'
 if(b23<0||e23<b23||!s.slice(b23,e23).includes(block23))throw Error('Unexpected roadside enclosure plan')
 swap(location23,'// Windblown thermal paper.',read('cabinet23.js').replace('for(let [x,z,a] of []){',location23))
 // The old GTS lid was under the corner of the first plinth. Keep the
 // same lid in clear paving between this cabinet and the cycle stands.
 sub('[42,85,.17],[19,96,0]', '[42.68,84.22,.17],[19,96,0]')
}
