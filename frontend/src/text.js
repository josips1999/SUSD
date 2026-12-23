// Za pretragu: mala slova bez kvačica, pa "kosarka" pronalazi "Košarka".
export const normalize = text => text.toLocaleLowerCase('hr').normalize('NFD').replace(/\p{Diacritic}/gu,'');
