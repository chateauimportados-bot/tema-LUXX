<?php
/**
 * Implementação do Customizer.
 *
 * @package Luxx_WP
 */

/**
 * Adiciona configurações ao Theme Customizer.
 *
 * @param WP_Customize_Manager $wp_customize Manager do Customizer.
 */
function luxx_wp_customize_register( WP_Customize_Manager $wp_customize ): void {
    $wp_customize->get_setting( 'blogname' )->transport         = 'postMessage';
    $wp_customize->get_setting( 'blogdescription' )->transport  = 'postMessage';
    $wp_customize->get_setting( 'header_textcolor' )->transport = 'postMessage';

    if ( isset( $wp_customize->selective_refresh ) ) {
        $wp_customize->selective_refresh->add_partial(
            'blogname',
            array(
                'selector'        => '.site-title a',
                'render_callback' => 'luxx_wp_customize_partial_blogname',
            )
        );
    }
}
add_action( 'customize_register', 'luxx_wp_customize_register' );

function luxx_wp_customize_partial_blogname(): void {
    bloginfo( 'name' );
}
