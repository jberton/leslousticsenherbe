document.addEventListener("DOMContentLoaded", function () {

  /* ==========================
     Gestion du menu (global)
  ========================== */
  document.querySelectorAll('a[href*="#"]').forEach(link => {
    link.addEventListener("click", function () {
      window.location.href = this.href;
    });
  });

  /* ==========================
     Accueil – hover images
  ========================== */

  const sortir = document.querySelector('.sortir');
  const equiper = document.querySelector('.equiper');
  const deplacer = document.querySelector('.deplacer');
  const explorer = document.querySelector('.explorer');

  const sortirhoverBlock = document.querySelector('.sortir-hover-image-text');
  const equiperhoverBlock = document.querySelector('.equiper-hover-image-text');
  const deplacerhoverBlock = document.querySelector('.deplacer-hover-image-text');
  const explorerhoverBlock = document.querySelector('.explorer-hover-image-text');

  // Si on n’est PAS sur la page d'accueil, on sort
  if (
    !sortir || !equiper || !deplacer || !explorer ||
    !sortirhoverBlock || !equiperhoverBlock || !deplacerhoverBlock || !explorerhoverBlock
  ) {
    return;
  }

  /* ===== Sortir ===== */
  sortir.addEventListener('mouseenter', () => {
    sortirhoverBlock.querySelector('.text-overlay').style.opacity = '1';
    sortirhoverBlock.querySelector('img').style.opacity = '0';
  });

  sortir.addEventListener('mouseleave', () => {
    sortirhoverBlock.querySelector('.text-overlay').style.opacity = '0';
    sortirhoverBlock.querySelector('img').style.opacity = '1';
  });

  /* ===== Équiper ===== */
  equiper.addEventListener('mouseenter', () => {
    equiperhoverBlock.querySelector('.text-overlay').style.opacity = '1';
    equiperhoverBlock.querySelector('img').style.opacity = '0';
  });

  equiper.addEventListener('mouseleave', () => {
    equiperhoverBlock.querySelector('.text-overlay').style.opacity = '0';
    equiperhoverBlock.querySelector('img').style.opacity = '1';
  });

  /* ===== Déplacer ===== */
  deplacer.addEventListener('mouseenter', () => {
    deplacerhoverBlock.querySelector('.text-overlay').style.opacity = '1';
    deplacerhoverBlock.querySelector('img').style.opacity = '0';
  });

  deplacer.addEventListener('mouseleave', () => {
    deplacerhoverBlock.querySelector('.text-overlay').style.opacity = '0';
    deplacerhoverBlock.querySelector('img').style.opacity = '1';
  });

  /* ===== Explorer ===== */
  explorer.addEventListener('mouseenter', () => {
    explorerhoverBlock.querySelector('.text-overlay').style.opacity = '1';
    explorerhoverBlock.querySelector('img').style.opacity = '0';
  });

  explorer.addEventListener('mouseleave', () => {
    explorerhoverBlock.querySelector('.text-overlay').style.opacity = '0';
    explorerhoverBlock.querySelector('img').style.opacity = '1';
  });

});


/* ==========================
  Mes services – hover images
  ========================== */

document.addEventListener("DOMContentLoaded", function () {
    const clubnature = document.querySelector('.clubnature-image-hover-text');
    const quatresaisons = document.querySelector('.quatresaisons-image-hover-text');
    const animation = document.querySelector('.animation-image-hover-text');
    const accompagnement = document.querySelector('.accompagnement-image-hover-text');

    // Si on n’est PAS sur la page Mes services, on sort
    if (
      !clubnature, !quatresaisons
    ) {
      return;
    }

    /* ===== Club nature ===== */
    clubnature.addEventListener('click', function() {
      clubnature.querySelector('.text-overlay').style.opacity = '1';
      clubnature.querySelector('.hover-text').style.opacity = '0';
      clubnature.querySelector('.hover-text').style.display = 'none';
    });
    clubnature.addEventListener('mouseenter', () => {
      clubnature.querySelector('.hover-text').style.opacity = '1';
      clubnature.querySelector('.hover-text').style.display = 'flex';
    });

    clubnature.addEventListener('mouseleave', () => {
      clubnature.querySelector('.text-overlay').style.opacity = '0';
      clubnature.querySelector('.hover-text').style.display = 'flex';
      clubnature.querySelector('.hover-text').style.opacity = '0';
    });
    // remplace mouseleave pour mobile
    clubnature.addEventListener('touchend', () => {
      clubnature.querySelector('.text-overlay').style.opacity = '0';
      clubnature.querySelector('.hover-text').style.display = 'flex';
      clubnature.querySelector('.hover-text').style.opacity = '0';
    });

    /* ===== Quatre saisons ===== */
    quatresaisons.addEventListener('click', function() {
      quatresaisons.querySelector('.text-overlay').style.opacity = '1';
      quatresaisons.querySelector('.hover-text').style.opacity = '0';
      quatresaisons.querySelector('.hover-text').style.display = 'none';
    });
    quatresaisons.addEventListener('mouseenter', () => {
      quatresaisons.querySelector('.hover-text').style.opacity = '1';
      quatresaisons.querySelector('.hover-text').style.display = 'flex';
    });

    quatresaisons.addEventListener('mouseleave', () => {
      quatresaisons.querySelector('.text-overlay').style.opacity = '0';
      quatresaisons.querySelector('.hover-text').style.display = 'flex';
      quatresaisons.querySelector('.hover-text').style.opacity = '0';
    });
    // remplace mouseleave pour mobile
    quatresaisons.addEventListener('touchend', () => {
      quatresaisons.querySelector('.text-overlay').style.opacity = '0';
      quatresaisons.querySelector('.hover-text').style.display = 'flex';
      quatresaisons.querySelector('.hover-text').style.opacity = '0';
    });

    /* ===== Animation ponctuelle ===== */
    animation.addEventListener('click', function() {
      animation.querySelector('.text-overlay').style.opacity = '1';
      animation.querySelector('.hover-text').style.opacity = '0';
      animation.querySelector('.hover-text').style.display = 'none';
    });
    animation.addEventListener('mouseenter', () => {
      animation.querySelector('.hover-text').style.opacity = '1';
      animation.querySelector('.hover-text').style.display = 'flex';
    });

    animation.addEventListener('mouseleave', () => {
      animation.querySelector('.text-overlay').style.opacity = '0';
      animation.querySelector('.hover-text').style.display = 'flex';
      animation.querySelector('.hover-text').style.opacity = '0';
    });
    // remplace mouseleave pour mobile
    animation.addEventListener('touchend', () => {
      animation.querySelector('.text-overlay').style.opacity = '0';
      animation.querySelector('.hover-text').style.display = 'flex';
      animation.querySelector('.hover-text').style.opacity = '0';
    });

    /* ===== Accompagnement ponctuelle ===== */
    accompagnement.addEventListener('click', function() {
      accompagnement.querySelector('.text-overlay').style.opacity = '1';
      accompagnement.querySelector('.hover-text').style.opacity = '0';
      accompagnement.querySelector('.hover-text').style.display = 'none';
    });
    accompagnement.addEventListener('mouseenter', () => {
      accompagnement.querySelector('.hover-text').style.opacity = '1';
      accompagnement.querySelector('.hover-text').style.display = 'flex';
    });

    accompagnement.addEventListener('mouseleave', () => {
      accompagnement.querySelector('.text-overlay').style.opacity = '0';
      accompagnement.querySelector('.hover-text').style.display = 'flex';
      accompagnement.querySelector('.hover-text').style.opacity = '0';
    });
    // remplace mouseleave pour mobile
    accompagnement.addEventListener('touchend', () => {
      accompagnement.querySelector('.text-overlay').style.opacity = '0';
      accompagnement.querySelector('.hover-text').style.display = 'flex';
      accompagnement.querySelector('.hover-text').style.opacity = '0';
    });

});
