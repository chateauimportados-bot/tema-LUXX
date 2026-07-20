<?php
/**
 * Botão Componente.
 * 
 * Exemplo de sistema de componentes reutilizáveis e desacoplados.
 *
 * @package Luxx_WP
 */

function luxx_wp_component_button( $args = array() ) {
    $defaults = array(
        'url'    => '#',
        'text'   => __( 'Click Here', 'luxx-wp' ),
        'class'  => 'btn btn-primary',
        'target' => '_self',
    );
    $args = wp_parse_args( $args, $defaults );
    ?>
    <a href="<?php echo esc_url( $args['url'] ); ?>" class="<?php echo esc_attr( $args['class'] ); ?>" target="<?php echo esc_attr( $args['target'] ); ?>">
        <?php echo esc_html( $args['text'] ); ?>
    </a>
    <?php
}
