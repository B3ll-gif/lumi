
/* =========================
   MOSTRAR TELAS
========================= */

function mostrarTela(id){

  // esconder todas as telas
  document.querySelectorAll('.tela')
  .forEach(tela => {

    tela.style.display = 'none';

  });

  // mostrar a tela clicada
  document.getElementById(id)
  .style.display = 'block';

}

/* =========================
   CADASTRO
========================= */

async function cadastrarUsuario(event){

  event.preventDefault();

  const nome = document.getElementById('nome').value;

  const email = document.getElementById('email').value;

  const senha = document.getElementById('senha').value;

  try{

    const resposta = await fetch(
      'http://localhost:3000/cadastro',

      {
        method:'POST',

        headers:{
          'Content-Type':'application/json'
        },

        body: JSON.stringify({
          nome,
          email,
          senha
        })

      }
    );

    const resultado = await resposta.text();

    alert(resultado);

    document.getElementById('formCadastro').reset();

  }catch(erro){

    console.log(erro);

    alert('Erro ao cadastrar.');

  }

}

/* =========================
   CARREGAR CURSOS
========================= */

async function carregarCursos(){

  try{

    const resposta = await fetch(
      'http://localhost:3000/cursos'
    );

    const cursos = await resposta.json();

    console.log(cursos);

  }catch(erro){

    console.log(erro);

  }

}

/* =========================
   MATRÍCULA
========================= */

async function matricular(event){

  event.preventDefault();

  const usuario_id = 1;

  const curso_id = 1;

  try{

    const resposta = await fetch(
      'http://localhost:3000/matricular',

      {
        method:'POST',

        headers:{
          'Content-Type':'application/json'
        },

        body: JSON.stringify({
          usuario_id,
          curso_id
        })

      }
    );

    const resultado = await resposta.text();

    alert(resultado);

  }catch(erro){

    console.log(erro);

    alert('Erro na matrícula.');

  }

}

/* =========================
   INICIAR SITE
========================= */

window.onload = () => {

  carregarCursos();

};

