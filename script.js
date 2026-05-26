function mostrarPagina(id, link) {
  document.querySelectorAll('.pagina').forEach(function(p) {
    p.classList.remove('ativa');
  });

  document.getElementById(id).classList.add('ativa');

  document.querySelectorAll('nav a').forEach(function(a) {
    a.classList.remove('ativo');
  });

  if (link) {
    link.classList.add('ativo');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  return false;
}

function enviarFormulario(event) {
  event.preventDefault();
  var sucesso = document.getElementById('form-sucesso');
  sucesso.style.display = 'block';
  event.target.querySelector('.btn-enviar').disabled = true;
  event.target.querySelector('.btn-enviar').textContent = 'Enviado!';
  window.scrollTo({ top: document.getElementById('contato').offsetTop, behavior: 'smooth' });
}
