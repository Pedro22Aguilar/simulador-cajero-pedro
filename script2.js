let saldoActual = CONFIG_CAJERO.saldoInicial;

function actualizarPantalla() {
  document.getElementById('saldo-disponible').textContent = formatearBs(saldoActual);
  document.getElementById('retiro-minimo').textContent = formatearBs(CONFIG_CAJERO.retiroMinimo);
  document.getElementById('retiro-maximo').textContent = formatearBs(CONFIG_CAJERO.retiroMaximo);
  document.getElementById('comision-retiro').textContent = formatearBs(CONFIG_CAJERO.comisionFija);
}

function mostrarMensaje(texto, tipo) {
  const elMensaje = document.getElementById('mensaje');
  elMensaje.textContent = texto;
  elMensaje.className = `mensaje ${tipo}`;
}

function procesarRetiro() {
  const inputImporte = document.getElementById('otro-importe');
  const raw = inputImporte.value.trim();

  if (raw === '') {
    mostrarMensaje('Ingrese un importe antes de confirmar el retiro.', 'error');
    return;
  }

  const importe = Number(raw);
  if (!Number.isInteger(importe) || importe <= 0) {
    mostrarMensaje('El importe debe ser un número entero positivo.', 'error');
    return;
  }

  if (importe < CONFIG_CAJERO.retiroMinimo) {
    mostrarMensaje(`El retiro mínimo es ${formatearBs(CONFIG_CAJERO.retiroMinimo)}.`, 'error');
    return;
  }

  if (importe > CONFIG_CAJERO.retiroMaximo) {
    mostrarMensaje(`El retiro máximo es ${formatearBs(CONFIG_CAJERO.retiroMaximo)}.`, 'error');
    return;
  }

  const total = importe + CONFIG_CAJERO.comisionFija;
  if (total > saldoActual) {
    mostrarMensaje(`Saldo insuficiente. Disponible: ${formatearBs(saldoActual)}.`, 'error');
    return;
  }

  saldoActual -= total;
  actualizarPantalla();
  inputImporte.value = '';
  mostrarMensaje(
    `Retiro exitoso de ${formatearBs(importe)}. Nuevo saldo: ${formatearBs(saldoActual)}.`,
    'exito'
  );
}

async function cargarCuentaSiHayServidor() {
  const contenedor = document.getElementById('contenedor-cuenta');
  if (!contenedor || location.protocol === 'file:') return;

  try {
    const resp = await fetch('cuenta.html');
    if (resp.ok) {
      contenedor.innerHTML = await resp.text();
    }
  } catch (_) {
    // Mantiene el bloque de respaldo ya renderizado en index.html
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await cargarCuentaSiHayServidor();
  actualizarPantalla();

  document.querySelectorAll('.btn-monto').forEach((boton) => {
    boton.addEventListener('click', () => {
      document.getElementById('otro-importe').value = boton.dataset.monto;
      const elMensaje = document.getElementById('mensaje');
      elMensaje.className = 'mensaje';
      elMensaje.textContent = '';
    });
  });

  document.getElementById('btn-retirar').addEventListener('click', procesarRetiro);
});