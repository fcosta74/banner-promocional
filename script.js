let textoFinal = '';
let linkFinal = '';

const campos = [
  'descricao', 'precoOriginal', 'precoVista', 'parcelado',
  'classificacao', 'frete', 'loja', 'link', 'temaEstilo'
];

campos.forEach(id => {
  document.getElementById(id).addEventListener('input', atualizarBanner);
  document.getElementById(id).addEventListener('change', atualizarBanner);
});
document.getElementById('imagemProduto').addEventListener('change', atualizarBanner);

function desenharTextoQuebrado(ctx, texto, x, yInicial, larguraMaxima, alturaLinha) {
  const linhas = texto.split('\n');
  let y = yInicial;
  linhas.forEach(linha => {
    const palavras = linha.split(' ');
    let linhaMontada = '';
    palavras.forEach(palavra => {
      const teste = linhaMontada + palavra + ' ';
      if (ctx.measureText(teste).width > larguraMaxima) {
        ctx.fillText(linhaMontada, x, y);
        y += alturaLinha;
        linhaMontada = palavra + ' ';
      } else {
        linhaMontada = teste;
      }
    });
    ctx.fillText(linhaMontada, x, y);
    y += alturaLinha;
  });
}

function validarCampos() {
  let valido = true;
  campos.forEach(id => {
    const campo = document.getElementById(id);
    campo.style.border = '';
    if (!campo.value.trim()) {
      campo.style.border = '2px solid red';
      valido = false;
    }
  });
  const link = document.getElementById('link');
  const regexLink = /^https?:\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;
  if (!regexLink.test(link.value.trim())) {
    link.style.border = '2px solid orange';
    valido = false;
  }
  const imagem = document.getElementById('imagemProduto');
  if (!imagem.files[0]) {
    imagem.style.border = '2px solid red';
    valido = false;
  }
  return valido;
}

function atualizarBanner() {
  if (!validarCampos()) return;

  const canvas = document.getElementById('bannerCanvas');
  const ctx = canvas.getContext('2d');
  const imgInput = document.getElementById('imagemProduto');
  const descricao = document.getElementById('descricao').value;
  const precoOriginal = document.getElementById('precoOriginal').value;
  const precoVista = document.getElementById('precoVista').value;
  const parcelado = document.getElementById('parcelado').value;
  const classificacao = document.getElementById('classificacao').value;
  const freteTexto = document.getElementById('frete').value;
  const loja = document.getElementById('loja').value;
  const link = document.getElementById('link').value;
  const tema = document.getElementById('temaEstilo').value;

  textoFinal = `${descricao}\n\nDe ${precoOriginal}\n✅ ${precoVista} à vista\n💳 ${parcelado}\n⭐ Classificação ${classificacao}\n${freteTexto}\n💙 ${loja}`;
  linkFinal = link;

  let corFundo = '#eaffea';
  let corTexto = '#000000';
  let corBorda = '#006600';
  let fonteTexto = 'Arial';

  switch (tema) {
    case 'moderno':
      corFundo = '#f0f0f0'; corTexto = '#333'; corBorda = '#007a3d'; fonteTexto = 'Verdana'; break;
    case 'retrô':
      corFundo = '#fff8dc'; corTexto = '#8b4513'; corBorda = '#a0522d'; fonteTexto = 'Georgia'; break;
    case 'vibrante':
      corFundo = '#ffeb3b'; corTexto = '#d50000'; corBorda = '#ff9800'; fonteTexto = 'Comic Sans MS'; break;
    case 'minimalista':
      corFundo = '#ffffff'; corTexto = '#000000'; corBorda = '#cccccc'; fonteTexto = 'Arial'; break;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    const img = new Image();
    img.onload = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = corFundo;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = corBorda;
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

      const logo = new Image();
      logo.onload = function () {
        const scale = 0.5;
        const logoWidth = 180 * scale;
        const logoHeight = logo.height * scale;
        const logoX = (canvas.width - logoWidth) / 2;
        const logoY = 30;
        ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight);

        const maxWidth = 400;
        const maxHeight = 250;
        let imgWidth = img.width;
        let imgHeight = img.height;
        const ratio = Math.min(maxWidth / imgWidth, maxHeight / imgHeight);
        imgWidth *= ratio;
        imgHeight *= ratio;
        const x = (canvas.width - imgWidth) / 2;
        const y = logoY + logoHeight + 20;

        ctx.drawImage(img, x, y, imgWidth, imgHeight);

        ctx.save();
        ctx.translate(canvas.width - 50, y + imgHeight);
        ctx.rotate(-Math.PI / 2);
        ctx.font = '12px Arial';
        ctx.fillStyle = '#444';
        ctx.fillText('📌 Produto sujeito a alteração de preço e estoque!', 0, 0);
        ctx.restore();

        ctx.font = `18px ${fonteTexto}`;
        ctx.fillStyle = corTexto;
        desenharTextoQuebrado(ctx, textoFinal, 40, y + imgHeight + 40, 420, 28);
      };
      logo.src = 'assets/logo.png';
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(imgInput.files[0]);
}

function copiarTexto() {
  const texto = `${textoFinal}\n\n👉 ${linkFinal}\n📌 Produto sujeito a alteração de preço e estoque`;
  navigator.clipboard.writeText(texto);
  alert("Texto copiado!");
}

function copiarLink() {
  navigator.clipboard.writeText(`👉 ${linkFinal}`);
  alert("Link copiado!");
}

function baixarImagem() {
  const canvas = document.getElementById('bannerCanvas');
  const link = document.createElement('a');
  link.download = 'banner-promocional.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function compartilharWhatsApp() {
  const texto = encodeURIComponent(`${textoFinal}\n\n👉 ${linkFinal}`);
  const url = `https://wa.me/?text=${texto}`;
  window.open(url, '_blank');
}