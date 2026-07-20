<?php
/**
 * Footer template part.
 *
 * @package Luxx_WP
 */
?>
    <footer id="colophon" class="site-footer">
        <div class="site-info">
            <a href="<?php echo esc_url( __( 'https://wordpress.org/', 'luxx-wp' ) ); ?>">
                <?php
                /* translators: %s: CMS name, i.e. WordPress. */
                printf( esc_html__( 'Proudly powered by %s', 'luxx-wp' ), 'WordPress' );
                ?>
            </a>
            <span class="sep"> | </span>
            <?php
            /* translators: 1: Theme name, 2: Theme author. */
            printf( esc_html__( 'Theme: %1$s by %2$s.', 'luxx-wp' ), 'Luxx WP', '<a href="#">AI Studio</a>' );
            ?>
        </div>
    </footer>
</div>
<?php wp_footer(); ?>
</body>
</html>
