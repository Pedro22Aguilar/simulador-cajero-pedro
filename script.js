const CONFIG_CAJERO = {
  saldoInicial: 2500, // Bs 2.500 (fijo)
  retiroMinimo: 57,   // Bs 57 (fijo)
  retiroMaximo: 1000, // Bs 1.000 (fijo)
  comisionFija: 0     // Bs 0 (fijo)
};

function formatearBs(valor) {
  return `Bs ${valor.toLocaleString('es-BO')}`;
}