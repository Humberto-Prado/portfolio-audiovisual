// Carrossel A Voz da Terra
const vozTerraItems = [
  document.getElementById('voz-terra-video'),
  document.getElementById('voz-terra-img')
];
const vozTerraDescs = [
  {
    desc: 'Vídeo produzido como parte do processo de criação do livro que leva o mesmo nome.',
    ativ: 'Captação e edição.'
  },
  {
    desc: 'Divulgação de lançamento do livro.',
    ativ: 'Captação, edição e fotografia.'
  }
];
let vozTerraIndex = 0;

function showVozTerra(idx) {
  vozTerraItems.forEach((el, i) => el.style.display = i === idx ? (el.tagName === 'IFRAME' ? 'block' : 'block') : 'none');
  document.getElementById('desc-voz-terra-text').textContent = vozTerraDescs[idx].desc;
  document.getElementById('desc-voz-terra-ativ').textContent = vozTerraDescs[idx].ativ;
}

showVozTerra(vozTerraIndex);

if(vozTerraItems[0] && vozTerraItems[1]) {
  document.getElementById('prev-voz-terra').onclick = (e) => {
    e.stopPropagation();
    vozTerraIndex = (vozTerraIndex - 1 + vozTerraItems.length) % vozTerraItems.length;
    showVozTerra(vozTerraIndex);
  };
  document.getElementById('next-voz-terra').onclick = (e) => {
    e.stopPropagation();
    vozTerraIndex = (vozTerraIndex + 1) % vozTerraItems.length;
    showVozTerra(vozTerraIndex);
  };
  // Modal para imagem
  const vozTerraImg = document.getElementById('voz-terra-img');
  const modalVozTerra = document.getElementById('modal-voz-terra');
  if(vozTerraImg && modalVozTerra) {
    vozTerraImg.onclick = (e) => {
      modalVozTerra.style.display = 'flex';
    };
    // Fecha apenas se clicar fora da imagem
    document.getElementById('modal-voz-terra-bg').onclick = (e) => { e.stopPropagation(); };
    modalVozTerra.onclick = () => { modalVozTerra.style.display = 'none'; };
  }
}

// Tabs do portfolio
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.onclick = function() {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.getAttribute('data-tab')).classList.add('active');
  };
});

// Modal de imagem Projeto Lixo Jornal
const imgLixo = document.getElementById('img-lixo-jornal');
const modalLixo = document.getElementById('modal-lixo-jornal');
if(imgLixo && modalLixo) {
  imgLixo.onclick = () => { modalLixo.style.display = 'flex'; };
  const modalLixoBg = modalLixo.querySelector('.modal-img-bg');
  if(modalLixoBg) modalLixoBg.onclick = (e) => { e.stopPropagation(); };
  modalLixo.onclick = (e) => { if(e.target === modalLixo) modalLixo.style.display = 'none'; };
}

// Carrossel e modal Livro Mana
const imgsMana = [
  document.getElementById('img-livro-mana'),
  document.getElementById('img-mana-equipe')
];
const modalMana = document.getElementById('modal-livro-mana');
const modalManaImg = document.getElementById('modal-livro-mana-img');
let manaIndex = 0;
const manaDescs = [
  {
    desc: 'Registro fotográfico para livro "Mana".',
    ativ: 'Fotografia.'
  },
  {
    desc: 'Equipe envolvida no projeto.',
    ativ: 'Fotografia.'
  }
];

function showManaImg(idx) {
  imgsMana.forEach((img, i) => img.style.display = i === idx ? 'block' : 'none');
  document.getElementById('desc-mana-text').textContent = manaDescs[idx].desc;
  document.getElementById('desc-mana-ativ').textContent = manaDescs[idx].ativ;
}

function showModalMana(idx) {
  if (modalMana && modalManaImg && imgsMana[idx]) {
    modalManaImg.src = imgsMana[idx].src;
    modalMana.style.display = 'flex';
  }
}

showManaImg(manaIndex);

if(imgsMana[0] && imgsMana[1]) {
  document.getElementById('prev-mana').onclick = (e) => {
    e.stopPropagation();
    manaIndex = (manaIndex - 1 + imgsMana.length) % imgsMana.length;
    showManaImg(manaIndex);
  };
  document.getElementById('next-mana').onclick = (e) => {
    e.stopPropagation();
    manaIndex = (manaIndex + 1) % imgsMana.length;
    showManaImg(manaIndex);
  };
  imgsMana.forEach((img, idx) => {
    img.onclick = () => showModalMana(idx);
  });
  const modalManaBg = modalMana.querySelector('.modal-img-bg');
  if(modalManaBg) modalManaBg.onclick = (e) => { e.stopPropagation(); };
  modalMana.onclick = (e) => { if(e.target === modalMana) modalMana.style.display = 'none'; };
}

// Carrossel e modal Cinema Com As Mãos
const cinemaItems = [
  document.getElementById('cinema-video'),
  document.getElementById('cinema-img1'),
  document.getElementById('cinema-img2'),
  document.getElementById('cinema-img4'),
  document.getElementById('cinema-img5'),
  document.getElementById('cinema-img6'),
  document.getElementById('cinema-img7')
];
const modalCinema = document.getElementById('modal-cinema');
const modalCinemaImg = document.getElementById('modal-cinema-img');
let cinemaIndex = 0;
const cinemaDescs = [
  {
    desc: 'Vídeo produzido como resultado do curso <a href="https://cinemacomasmaos.blogspot.com/" target="_blank" style="color:#0f8cc8; text-decoration:none;">Cinema Com As Mãos</a> realizado em diversas escolas públicas para alunos do ensino médio.',
    ativ: 'Educador.'
  },
  {
    desc: 'Registro fotográfico da oficina Cinema Com As Mãos.',
    ativ: 'Educador.'
  },
  {
    desc: 'Registro fotográfico da oficina de cinema para crianças do Centro de Formação do bairro Patrimônio em Uberlândia-MG.',
    ativ: 'Educador.'
  },
  {
    desc: 'Certificado de participação como educador no projeto Cinema Na Minha Comunidade.',
    ativ: 'Educador.'
  },
  {
    desc: 'Registro fotográfico da oficina Cinema na Minha Comunidade.',
    ativ: 'Educador.'
  },
  {
    desc: 'Registro fotográfico da oficina Dobradura e Cinema realizada na Oficina Cultural de Uberlândia.',
    ativ: 'Educador.'
  },
  {
    desc: 'Projeto educacional "Realidade de um Sonho" - formação audiovisual.',
    ativ: 'Educador.'
  }
];

function showCinemaItem(idx) {
  cinemaItems.forEach((item, i) => item.style.display = i === idx ? (item.tagName === 'IFRAME' ? 'block' : 'block') : 'none');
  document.getElementById('desc-cinema-text').innerHTML = cinemaDescs[idx].desc;
  document.getElementById('desc-cinema-ativ').textContent = cinemaDescs[idx].ativ;
}

function showModalCinema(idx) {
  if (modalCinema && modalCinemaImg && cinemaItems[idx] && cinemaItems[idx].tagName === 'IMG') {
    modalCinemaImg.src = cinemaItems[idx].src;
    modalCinemaImg.alt = cinemaItems[idx].alt;
    modalCinema.style.display = 'flex';
  }
}

showCinemaItem(cinemaIndex);

if(cinemaItems[0] && cinemaItems[1] && cinemaItems[2] && cinemaItems[3] && cinemaItems[4] && cinemaItems[5] && cinemaItems[6]) {
  document.getElementById('prev-cinema').onclick = (e) => {
    e.stopPropagation();
    cinemaIndex = (cinemaIndex - 1 + cinemaItems.length) % cinemaItems.length;
    showCinemaItem(cinemaIndex);
  };
  document.getElementById('next-cinema').onclick = (e) => {
    e.stopPropagation();
    cinemaIndex = (cinemaIndex + 1) % cinemaItems.length;
    showCinemaItem(cinemaIndex);
  };
  // Modal para imagens - funciona para ambos os certificados
  cinemaItems.forEach((item, idx) => {
    if(item && item.tagName === 'IMG') {
      item.onclick = () => showModalCinema(idx);
    }
  });
  // Fecha apenas se clicar fora da imagem
  document.getElementById('modal-cinema-bg').onclick = (e) => { e.stopPropagation(); };
  modalCinema.onclick = () => { modalCinema.style.display = 'none'; };
}

// Carrossel Starlink
const starlinkItems = [
  document.getElementById('starlink-video'),
  document.getElementById('starlink-instagram')
];
const starlinkDescs = [
  {
    desc: 'Cobertura da instalação da primeira Starlink em equipamentos John Deere no Brasil.',
    ativ: 'Captação audiovisual e edição.'
  },
  {
    desc: 'Link do vídeo no Instagram',
    ativ: 'Captação audiovisual e edição.'
  }
];
let starlinkIndex = 0;

function showStarlinkItem(idx) {
  starlinkItems.forEach((el, i) => el.style.display = i === idx ? (el.tagName === 'IFRAME' ? 'block' : 'block') : 'none');
  document.getElementById('desc-starlink-text').textContent = starlinkDescs[idx].desc;
  document.getElementById('desc-starlink-ativ').textContent = starlinkDescs[idx].ativ;
}

showStarlinkItem(starlinkIndex);

if(starlinkItems[0] && starlinkItems[1]) {
  document.getElementById('prev-starlink').onclick = (e) => {
    e.stopPropagation();
    starlinkIndex = (starlinkIndex - 1 + starlinkItems.length) % starlinkItems.length;
    showStarlinkItem(starlinkIndex);
  };
  document.getElementById('next-starlink').onclick = (e) => {
    e.stopPropagation();
    starlinkIndex = (starlinkIndex + 1) % starlinkItems.length;
    showStarlinkItem(starlinkIndex);
  };
}

// Função global para fechar modais com tecla ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    // Fecha modal do Projeto Lixo
    const modalLixo = document.getElementById('modal-lixo-jornal');
    if (modalLixo && modalLixo.style.display === 'flex') {
      modalLixo.style.display = 'none';
    }
    
    // Fecha modal do Livro Mana
    const modalMana = document.getElementById('modal-livro-mana');
    if (modalMana && modalMana.style.display === 'flex') {
      modalMana.style.display = 'none';
    }
    
    // Fecha modal do Cinema
    if (modalCinema && modalCinema.style.display === 'flex') {
      modalCinema.style.display = 'none';
    }
    
    // Fecha modal do A Voz da Terra
    const modalVozTerra = document.getElementById('modal-voz-terra');
    if (modalVozTerra && modalVozTerra.style.display === 'flex') {
      modalVozTerra.style.display = 'none';
    }
  }
});
