// What SWIG needs to read the kit's headers on every leg that bridges them: the prelude of the header
// that is not self-contained and the declaration the kit never defines. Spread into cpp({ … }).
export const conformanceCpp = {
    headerPrelude: { 'confprelude.h': ['confpreludedeps.h'] },
    ignoredDeclarations: { 'conftypes.h': ['confTypeDeclaredOnly'] },
};
