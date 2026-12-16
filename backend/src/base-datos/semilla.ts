import fuenteDatos from './fuente-datos';
import { sembrar } from './sembrar';

async function ejecutar() {
  await fuenteDatos.initialize();
  try {
    const cargo = await sembrar(fuenteDatos);
    console.log(
      cargo
        ? 'Datos iniciales cargados: 3 tipos y 15 habitaciones.'
        : 'El inventario ya tiene datos: no se cambió nada.',
    );
  } finally {
    await fuenteDatos.destroy();
  }
}

ejecutar().catch((error) => {
  console.error(error);
  process.exit(1);
});
