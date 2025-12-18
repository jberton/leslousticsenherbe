<?php
/**
 * Footer personnalisé
 */
if ( ! defined( 'ABSPATH' ) ) {
  exit;
}
?>

<footer class="site-footer">
  <div class="footer-overlay">
    <div class="footer-content">

      <div class="footer-col">
        <h4>Contacts :</h4>
        <p>Tel : 06 14 52 28 87</p>
        <p>
          Mail :
          <a href="mailto:leslousticsenherbe@gmail.com">
            leslousticsenherbe@gmail.com
          </a>
        </p>
      </div>

      <div class="footer-col">
        <h4>Réseaux sociaux :</h4>
        <a href="#" class="social">Instagram</a>
        <a href="#" class="social">Facebook</a>
      </div>

    </div>

    <div class="footer-bottom">
      <span>© Copyright. Images protégées</span>
      <a href="<?php echo esc_url( get_permalink( get_option( 'wp_page_for_privacy_policy' ) ) ); ?>" class="legal btn">
        Mentions légales
      </a>
    </div>

    <div class="footer-logo">
      <img src="<?php echo get_stylesheet_directory_uri(); ?>/assets/images/logo-footer.png"
          alt="Logo Les Loustics en Herbe">
    </div>

  </div>
</footer>