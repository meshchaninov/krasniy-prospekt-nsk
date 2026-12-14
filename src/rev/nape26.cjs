// The rear skull meets the neck below the hairline. The jaw's
// occlusion is strongest under the chin and falls off towards the ears.
sub("shadow*=(1.-(.354+.21*front)*jaw)*(1-.42*collar)*(1-.158*nape)","shadow*=(1.-(.354+.21*front-.247*nape)*jaw)*(1-.42*collar)*(1+.062*nape)")
