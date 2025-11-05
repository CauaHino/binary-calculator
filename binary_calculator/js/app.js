const num1Input = document.getElementById('num1');
        const num2Input = document.getElementById('num2');
        const operadorSelect = document.getElementById('operador');
        const calcularBtn = document.getElementById('calcularBtn');
        const resultadoBinSpan = document.getElementById('resultadoBin');
        const resultadoDecSpan = document.getElementById('resultadoDec');
        const errorP = document.getElementById('error');
        const resultadosContenedor = document.getElementById('resultadosContenedor');

        // --- Event Listener para el botón ---
        calcularBtn.addEventListener('click', calcular);

        // --- Función principal de cálculo ---
        function calcular() {
            // Ocultar errores y resultados anteriores
            ocultarMensajes();

            const bin1 = num1Input.value.trim();
            const bin2 = num2Input.value.trim();
            const operacion = operadorSelect.value;

            // --- 1. Validación de entradas ---
            if (!esBinarioValido(bin1) || !esBinarioValido(bin2)) {
                mostrarError("Error: Introduce solo números binarios válidos (0 y 1).");
                return;
            }

            // --- 2. Conversión a Decimal ---
            // Usamos parseInt(string, base) para convertir de binario (base 2) a decimal (base 10)
            const dec1 = parseInt(bin1, 2);
            const dec2 = parseInt(bin2, 2);

            let resultadoDecimal = 0;

            // --- 3. Realizar la operación en Decimal ---
            switch (operacion) {
                case 'add':
                    resultadoDecimal = dec1 + dec2;
                    break;
                case 'subtract':
                    resultadoDecimal = dec1 - dec2;
                    break;
                case 'multiply':
                    resultadoDecimal = dec1 * dec2;
                    break;
                case 'divide':
                    if (dec2 === 0) {
                        mostrarError("Error: No se puede dividir por cero.");
                        return;
                    }
                    // Usamos Math.floor para obtener solo la parte entera de la división
                    resultadoDecimal = Math.floor(dec1 / dec2);
                    break;
                default:
                    mostrarError("Error: Operación no reconocida.");
                    return;
            }

            // --- 4. Conversión del resultado a Binario ---
            // Usamos (numero).toString(base) para convertir de decimal (base 10) a binario (base 2)
            // Manejamos el caso de resultados negativos
            let resultadoBinario;
            if (resultadoDecimal < 0) {
                // Convertir el valor absoluto a binario y añadir un signo negativo
                resultadoBinario = '-' + (Math.abs(resultadoDecimal).toString(2));
            } else {
                resultadoBinario = resultadoDecimal.toString(2);
            }

            // --- 5. Mostrar resultados ---
            mostrarResultados(resultadoBinario, resultadoDecimal);
        }

        // --- Funciones auxiliares ---

        /**
         * Comprueba si una cadena es un número binario válido.
         * Usa una expresión regular (RegEx) para verificar que solo contenga '0' o '1'.
         */
        function esBinarioValido(binStr) {
            if (binStr === '') return false; // No puede estar vacío
            const binRegex = /^[01]+$/;
            return binRegex.test(binStr);
        }

        /** Muestra un mensaje de error */
        function mostrarError(mensaje) {
            errorP.textContent = mensaje;
            errorP.style.display = 'block';
            resultadosContenedor.style.display = 'none';
        }

        /** Muestra los resultados finales */
        function mostrarResultados(bin, dec) {
            resultadoBinSpan.textContent = bin;
            resultadoDecSpan.textContent = dec;
            resultadosContenedor.style.display = 'block';
            errorP.style.display = 'none';
        }

        /** Oculta mensajes de error y resultados */
        function ocultarMensajes() {
            errorP.style.display = 'none';
            resultadosContenedor.style.display = 'none';
        }