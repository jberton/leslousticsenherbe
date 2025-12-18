</div>

<svg class="footer-wave" viewBox="0 0 1440 240" preserveAspectRatio="none">
  <path
    d="M0,130
       C70,-50 150,280 260,140
       350,-20 460,260 560,120
       650,10 760,300 860,150
       960,-40 1080,240 1180,110
       1260,0 1340,320 1440,130
       L1440,0 L0,0 Z"
    fill="#ffffff"
  />
</svg>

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

		<a href="https://www.instagram.com/les_loustics_en_herbe/" class="social">
			<svg viewBox="0 0 24 24" class="icon">
			<path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm8.5 1.5h-8.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7zm5.5-.75a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5z"/>
			</svg>
			Instagram
		</a>

		<a href="https://www.facebook.com/people/Les-Loustics-en-Herbe/100094042496494/" class="social">
			<svg viewBox="0 0 24 24" class="icon">
			<path d="M22 12.07C22 6.48 17.52 2 11.93 2C6.48 2 2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.02h-2.54v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.61.76-1.61 1.54v1.85h2.74l-.44 2.91h-2.3v7.02C18.34 21.2 22 17.06 22 12.07z"/>
			</svg>
			Facebook
		</a>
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
    <?php wp_footer(); ?>
	</body>
</html>