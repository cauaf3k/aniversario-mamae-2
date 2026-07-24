document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("entrar");
    const musica = document.getElementById("musica");
    const inicio = document.getElementById("inicio");
    const mensagem = document.getElementById("mensagem");
    const botaoContinuar = document.getElementById("continuar");
    const contadorArea = document.getElementById("contador-area");
    const botaoHistoria = document.getElementById("ver-historia");
    const albumArea = document.getElementById("album-area");
    const fotoAlbum = document.getElementById("foto-album");
    const fraseAlbum = document.getElementById("frase-album");
    const botaoAnterior = document.getElementById("foto-anterior");
    const botaoProxima = document.getElementById("proxima-foto");
    const botaoCarta = document.getElementById("ler-carta");
    const cartaArea = document.getElementById("carta-area");
    const textoCarta = document.getElementById("texto-carta");
    const botaoFinal = document.getElementById("abrir-final");
    const finalArea = document.getElementById("final-area");

    const elementos = [botao,musica,inicio,mensagem,botaoContinuar,contadorArea,botaoHistoria,albumArea,fotoAlbum,fraseAlbum,botaoAnterior,botaoProxima,botaoCarta,cartaArea,textoCarta,botaoFinal,finalArea];
    if (elementos.some(el => !el)) {
        alert("Erro: algum elemento não foi encontrado.");
        return;
    }

    botao.addEventListener("click", function () {
        musica.volume = 0.7;
        musica.play().catch(function (erro) {
            console.warn("A música não iniciou automaticamente:", erro);
        }).finally(function () {
            inicio.style.display = "none";
            mensagem.style.display = "block";
        });
    });

    botaoContinuar.addEventListener("click", function () {
        mensagem.style.display = "none";
        contadorArea.style.display = "block";
        atualizarContador();
    });

    botaoHistoria.addEventListener("click", function () {
        contadorArea.style.display = "none";
        albumArea.style.display = "block";
        mostrarFoto();
    });

    const fotos = [
        "./imagens/foto1.jpg","./imagens/foto2.jpg","./imagens/foto3.jpg","./imagens/foto4.jpg","./imagens/foto5.jpg"
    ];
    const frases = [
        "Foi aqui que nossa história começou. ❤️",
        "Cada abraço seu sempre foi o meu lugar seguro.",
        "Seu amor me ensinou o verdadeiro significado da força.",
        "Obrigado por nunca desistir de mim.",
        "Você é o maior presente que Deus me deu. 💖"
    ];
    let fotoAtual = 0;

    function mostrarFoto() {
        fotoAlbum.style.animation = "none";
        setTimeout(function () {
            fotoAlbum.src = fotos[fotoAtual];
            fraseAlbum.textContent = frases[fotoAtual];
            fotoAlbum.style.animation = "virarPagina .7s ease";
        }, 50);
        botaoAnterior.style.visibility = fotoAtual === 0 ? "hidden" : "visible";
        if (fotoAtual === fotos.length - 1) {
            botaoProxima.style.display = "none";
            botaoCarta.style.display = "inline-block";
        } else {
            botaoProxima.style.display = "inline-block";
            botaoCarta.style.display = "none";
        }
    }

    botaoProxima.addEventListener("click", function () {
        if (fotoAtual < fotos.length - 1) { fotoAtual++; mostrarFoto(); }
    });
    botaoAnterior.addEventListener("click", function () {
        if (fotoAtual > 0) { fotoAtual--; mostrarFoto(); }
    });

    const carta = `Mamãe,

Não sei muito o que escrever em mensagens de aniversário, mas gostaria de agradecer por tudo que a senhora fez por mim ao longo da minha vida.

Eu te amo muito, muito, muito mesmo, mais do que a senhora imagina.

Quero pedir desculpas por todo trabalho que eu dou e pedir a Deus que abençoe cada passo que a senhora der.

Que Ele a guarde, a proteja e esteja sempre ao seu lado.

Muito obrigado por tudo.

Beijos.

Eu te amo! ❤️`;

    let escrevendoCarta = false;
    botaoCarta.addEventListener("click", function () {
        albumArea.style.display = "none";
        cartaArea.style.display = "block";
        if (!escrevendoCarta) {
            escrevendoCarta = true;
            textoCarta.textContent = "";
            escreverCarta();
        }
    });

    function escreverCarta() {
        let letraAtual = 0;
        function digitar() {
            if (letraAtual < carta.length) {
                textoCarta.textContent += carta.charAt(letraAtual++);
                setTimeout(digitar, 35);
            } else {
                botaoFinal.style.display = "block";
            }
        }
        digitar();
    }

    botaoFinal.addEventListener("click", function () {
        cartaArea.style.display = "none";
        finalArea.style.display = "block";
        criarCoracoes();
        criarConfetes();
        criarFogos();
        criarPetalas();
    });

    function criarCoracoes() {
        for (let i = 0; i < 30; i++) {
            setTimeout(function () {
                const coracao = document.createElement("div");
                coracao.className = "coracao-flutuante";
                coracao.textContent = "❤️";
                coracao.style.left = Math.random() * 100 + "vw";
                coracao.style.fontSize = (20 + Math.random() * 20) + "px";
                document.body.appendChild(coracao);
                setTimeout(() => coracao.remove(), 5000);
            }, i * 120);
        }
    }

    function criarConfetes() {
        const simbolos = ["🎉","✨","🌸","💖","🎊"];
        for (let i = 0; i < 50; i++) {
            setTimeout(function () {
                const confete = document.createElement("div");
                confete.className = "confete";
                confete.textContent = simbolos[Math.floor(Math.random()*simbolos.length)];
                confete.style.left = Math.random()*100 + "vw";
                confete.style.fontSize = (18 + Math.random()*18) + "px";
                document.body.appendChild(confete);
                setTimeout(() => confete.remove(), 4000);
            }, i*70);
        }
    }

    function criarFogos() {
        for (let i = 0; i < 12; i++) {
            setTimeout(function () {
                const fogo = document.createElement("div");
                fogo.className = "fogo";
                fogo.textContent = "✨";
                fogo.style.left = (10 + Math.random() * 80) + "vw";
                fogo.style.top = (10 + Math.random() * 50) + "vh";
                document.body.appendChild(fogo);
                setTimeout(() => fogo.remove(), 1500);
            }, i * 300);
        }
    }

    function criarPetalas() {
        for (let i = 0; i < 35; i++) {
            setTimeout(function () {
                const petala = document.createElement("div");
                petala.className = "petala";
                petala.textContent = "🌹";
                petala.style.left = Math.random() * 100 + "vw";
                petala.style.fontSize = (18 + Math.random() * 18) + "px";
                document.body.appendChild(petala);
                setTimeout(() => petala.remove(), 6000);
            }, i * 150);
        }
    }

    function atualizarContador() {
        const dataInicial = new Date(2010, 11, 10, 0, 0, 0);
        const agora = new Date();
        let anos = agora.getFullYear() - dataInicial.getFullYear();
        let meses = agora.getMonth() - dataInicial.getMonth();
        let dias = agora.getDate() - dataInicial.getDate();
        if (dias < 0) {
            meses--;
            dias += new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
        }
        if (meses < 0) { anos--; meses += 12; }
        document.getElementById("anos").textContent = anos;
        document.getElementById("meses").textContent = meses;
        document.getElementById("dias").textContent = dias;
        document.getElementById("horas").textContent = agora.getHours().toString().padStart(2, "0");
    }

    atualizarContador();
    setInterval(atualizarContador, 60000);
});
