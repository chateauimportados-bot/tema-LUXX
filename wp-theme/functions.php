<?php
/**
 * Funções e definições do Luxx WP.
 *
 * @package Luxx_WP
 * @since 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

/**
 * Configuração inicial do tema.
 */
function luxx_wp_setup(): void {
    // Carrega o textdomain para i18n.
    load_theme_textdomain( 'luxx-wp', get_template_directory() . '/languages' );

    // Adiciona links automáticos de feed.
    add_theme_support( 'automatic-feed-links' );

    // Suporte para title tag.
    add_theme_support( 'title-tag' );

    // Suporte para miniaturas de post.
    add_theme_support( 'post-thumbnails' );

    // Registra menus de navegação.
    register_nav_menus(
        array(
            'menu-1' => esc_html__( 'Primary', 'luxx-wp' ),
        )
    );

    // Suporte para HTML5.
    add_theme_support(
        'html5',
        array(
            'search-form',
            'comment-form',
            'comment-list',
            'gallery',
            'caption',
            'style',
            'script',
        )
    );

    // Suporte ao WooCommerce.
    add_theme_support( 'woocommerce' );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );

    // Suporte ao block editor e theme.json
    add_theme_support( 'wp-block-styles' );
    add_theme_support( 'align-wide' );
}
add_action( 'after_setup_theme', 'luxx_wp_setup' );

/**
 * Enfileira scripts e estilos.
 */
function luxx_wp_scripts(): void {
    wp_enqueue_style( 'luxx-wp-style', get_stylesheet_uri(), array(), '1.0.0' );
    
    // Motion Design System CSS
    wp_enqueue_style( 'luxx-wp-motion-style', get_template_directory_uri() . '/assets/css/motion.css', array(), '1.0.0' );

    // GSAP
    wp_enqueue_script( 'gsap', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', array(), '3.12.5', true );
    wp_enqueue_script( 'gsap-scrolltrigger', 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', array('gsap'), '3.12.5', true );
    
    // Motion Design System JS
    wp_enqueue_script( 'luxx-wp-motion-script', get_template_directory_uri() . '/assets/js/motion.js', array('gsap', 'gsap-scrolltrigger'), '1.0.0', true );
}
add_action( 'wp_enqueue_scripts', 'luxx_wp_scripts' );

// Carrega arquivos de inc/
require get_template_directory() . '/inc/customizer.php';
require get_template_directory() . '/inc/woocommerce.php';
