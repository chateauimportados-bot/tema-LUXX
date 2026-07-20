<?php
/**
 * Funções específicas para WooCommerce.
 *
 * @package Luxx_WP
 */

if ( ! class_exists( 'WooCommerce' ) ) {
    return;
}

/**
 * Ajustes do WooCommerce.
 */
function luxx_wp_woocommerce_setup(): void {
    add_theme_support(
        'woocommerce',
        array(
            'thumbnail_image_width' => 300,
            'single_image_width'    => 600,
            'product_grid'          => array(
                'default_rows'    => 3,
                'min_rows'        => 2,
                'max_rows'        => 8,
                'default_columns' => 4,
                'min_columns'     => 2,
                'max_columns'     => 5,
            ),
        )
    );
}
add_action( 'after_setup_theme', 'luxx_wp_woocommerce_setup' );
