#!/usr/bin/env python3
"""
Conversor en lote de imágenes JPG, JPEG y PNG a formato WebP,
conservando la estructura de directorios original y permitiendo escalar dimensiones.
Requiere: python-pillow (sudo pacman -S python-pillow)
"""

import argparse
from pathlib import Path
from PIL import Image, ImageOps


# ==================== CONFIGURACIÓN (editá a gusto) ====================
CALIDAD = 80  # 0 a 100. Calidad de compresión WebP.
ESCALA = 50    # 1 a 100. % del ancho y alto original (100 = no achicar).
# =======================================================================


def validar_escala(valor: str) -> int:
    ivalor = int(valor)
    if ivalor < 1 or ivalor > 100:
        raise argparse.ArgumentTypeError(
            f"La escala debe ser un entero entre 1 y 100 (recibido: {valor})."
        )
    return ivalor


def convertir_imagenes(
    origen: Path,
    destino: Path,
    calidad: int = CALIDAD,
    escala: int = ESCALA,
    png_sin_perdida: bool = False,
    solo_raiz: bool = False,
    borrar_originales: bool = False,
) -> None:
    if not origen.exists() or not origen.is_dir():
        print(f"Error: La carpeta de origen '{origen}' no existe.")
        return

    origen_resuelto = origen.resolve()
    destino_resuelto = destino.resolve()
    destino_resuelto.mkdir(parents=True, exist_ok=True)

    extensiones = {".jpg", ".jpeg", ".png"}
    archivos = origen_resuelto.iterdir() if solo_raiz else origen_resuelto.rglob("*")

    convertidos = 0
    errores = 0

    for archivo in archivos:
        if not archivo.is_file() or archivo.suffix.lower() not in extensiones:
            continue

        # Evitar reprocesar imágenes si la carpeta de destino está dentro del origen
        if destino_resuelto == archivo.parent or destino_resuelto in archivo.parents:
            continue

        # Conserva exactamente la ruta relativa original dentro del destino
        ruta_relativa = archivo.relative_to(origen_resuelto)
        subcarpeta_destino = destino_resuelto / ruta_relativa.parent
        subcarpeta_destino.mkdir(parents=True, exist_ok=True)
        salida = subcarpeta_destino / f"{archivo.stem}.webp"

        try:
            with Image.open(archivo) as img:
                # Corrige la orientación EXIF antes de leer dimensiones o redimensionar
                img = ImageOps.exif_transpose(img)

                if escala < 100:
                    # Pillow fuerza NEAREST en imágenes con paleta (P) o de 1 bit:
                    # hay que pasarlas a color real para que LANCZOS se aplique
                    if img.mode in ("P", "1"):
                        img = img.convert("RGBA")

                    nuevo_ancho = max(1, round(img.width * (escala / 100)))
                    nuevo_alto = max(1, round(img.height * (escala / 100)))
                    img = img.resize((nuevo_ancho, nuevo_alto), Image.Resampling.LANCZOS)

                es_png = archivo.suffix.lower() == ".png"
                usar_lossless = png_sin_perdida and es_png
                img.save(
                    salida,
                    "WEBP",
                    quality=calidad,
                    lossless=usar_lossless,
                    method=4,
                )
            print(f"[OK] ({escala}%) {ruta_relativa} -> {salida}")
            convertidos += 1

            if borrar_originales:
                archivo.unlink()

        except Exception as e:
            print(f"[ERROR] No se pudo convertir '{ruta_relativa}': {e}")
            errores += 1

    print(f"\nProceso finalizado. Convertidos: {convertidos} | Errores: {errores}")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Convierte imágenes JPG, JPEG y PNG a WebP conservando la estructura de carpetas y escalando dimensiones."
    )
    parser.add_argument(
        "-o",
        "--origen",
        type=Path,
        default=Path("."),
        help="Carpeta raíz con las imágenes originales (por defecto: carpeta actual).",
    )
    parser.add_argument(
        "-d",
        "--destino",
        type=Path,
        default=Path("salida_webp"),
        help="Carpeta destino donde se replicará la estructura (por defecto: ./salida_webp).",
    )
    parser.add_argument(
        "-q",
        "--calidad",
        type=int,
        default=CALIDAD,
        choices=range(0, 101),
        metavar="0-100",
        help=f"Calidad de compresión WebP de 0 a 100 (por defecto: {CALIDAD}).",
    )
    parser.add_argument(
        "-s",
        "--escala",
        type=validar_escala,
        default=ESCALA,
        metavar="1-100",
        help=f"Porcentaje de escala del tamaño original, ej. 80 para 80%% (por defecto: {ESCALA}).",
    )
    parser.add_argument(
        "--lossless-png",
        action="store_true",
        help="Guardar los archivos PNG con compresión sin pérdida.",
    )
    parser.add_argument(
        "--solo-raiz",
        action="store_true",
        help="Procesar únicamente la carpeta principal sin entrar en subcarpetas.",
    )
    parser.add_argument(
        "--borrar-originales",
        action="store_true",
        help="Eliminar los archivos originales tras una conversión exitosa.",
    )

    args = parser.parse_args()

    # argparse no valida los valores por defecto, así que se chequean acá
    if not 0 <= args.calidad <= 100:
        parser.error(f"CALIDAD debe estar entre 0 y 100 (recibido: {args.calidad}).")
    if not 1 <= args.escala <= 100:
        parser.error(f"ESCALA debe estar entre 1 y 100 (recibido: {args.escala}).")
    convertir_imagenes(
        origen=args.origen,
        destino=args.destino,
        calidad=args.calidad,
        escala=args.escala,
        png_sin_perdida=args.lossless_png,
        solo_raiz=args.solo_raiz,
        borrar_originales=args.borrar_originales,
    )


if __name__ == "__main__":
    main()
