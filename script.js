document.addEventListener('DOMContentLoaded', () => {
    /*ELEMENTOS DO SITE*/
    const btnTema = document.getElementById('btnTema');
    const btnAumentar = document.getElementById('btnAumentarFonte');
    const btnDiminuir = document.getElementById('btnDiminuirFonte');

    const btnCalcular = document.getElementById('btnCalcular');
    
    const inputPeso = document.getElementById('pesoCarro');
    const inputPotencia = document.getElementById('potenciaCarro');

    const divResultado = document.getElementById('resultado');
    const textoResultado = document.getElementById('textoResultado');
    const classificacaoResultado = document.getElementById('classificacaoResultado');

    /*TAMANHO DA FONTE*/
    let tamanhoFonte = 16;

    if(btnAumentar && btnDiminuir) {
        btnAumentar.addEventListener('click', () => {
            if(tamanhoFonte < 26) {
                tamanhoFonte += 2;
                document.documentElement.style.fontSize = `${tamanhoFonte}px`;
            }
        });
        btnDiminuir.addEventListener('click', () => {
            if (tamanhoFonte > 12) {
            tamanhoFonte -= 2;
            document.documentElement.style.fontSize = `${tamanhoFonte}px`;
            }

        });
    }

    /*MODO CLARO / ESCURO*/
    if(btnTema) {
        btnTema.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');

            if(document.body.classList.contains('light-mode')) {
                btnTema.textContent = '☀ Modo Claro';
            } else {
                btnTema.textContent = '🌙 Modo Escuro';
            }
        });
    }

    /*CALCULADORA DE PESO / POTÊNCIA*/
    if(btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            const peso = parseFloat(inputPeso.value);
            const potencia = parseFloat(inputPotencia.value);

            /*Verificação dos valores*/
            if(
                isNaN(peso) ||
                isNaN(potencia) ||
                peso <= 0 ||
                potencia <= 0
            ) {
                alert('Por favor, informe um peso e uma potência válidos.');
                return;
            }

            /*Calculo da relação peso/potência*/
            const relacao = peso / potencia;

            /*Resultado pricipal*/
            textoResultado.innerHTML = `Esse carro possui uma relação de <strong>${relacao.toFixed(2)} kg/CV</strong>.`;

            /*CLASSIFICAÇÃO DO RESULTADO*/
            let classificacao = '';
            let emoji = '';

            if(relacao <= 4) {
                emoji = '🏆';

                classificacao = '<strong>Excelente!</strong> Relação peso potência muito favorável. O carro possui bastante potência para o seu peso.'
            } else if(relacao <= 5) {
                emoji = '🏎';

                classificacao = '<strong>Muito boa!</strong> O veículo apresenta uma ótima relação entre peso e potência.';
            } else if(relacao <= 6) {
                emoji = '👍'

                classificacao = '<strong>Boa!</strong> A relação é equilibrada e oferece um desempenho interessante.'
            } else if(relacao <= 8) {
                emoji = '⚙';

                classificacao =  '<strong>Moderada.</strong> O peso começa a ter uma influência maior sobre o desempenho do veículo.';
            } else {
                emoji = '🐌';

                classificacao = '<strong>Desfavorável.</strong> O veículo possui bastante peso para a quantidade de potência disponível.';
            }

            classificacaoResultado.innerHTML = `${emoji} ${classificacao}`;

            /*Mostra o resultado*/
            divResultado.classList.remove('hidden');
        });
    }
})