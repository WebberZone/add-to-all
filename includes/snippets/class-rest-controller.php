<?php
/**
 * REST access to snippets.
 *
 * @since 2.4.8
 *
 * @package WebberZone\Snippetz
 */

namespace WebberZone\Snippetz\Snippets;

defined( 'ABSPATH' ) || exit;

/**
 * Require settings access when reading snippets through REST.
 *
 * @since 2.4.8
 */
class REST_Controller extends \WP_REST_Posts_Controller {

	/**
	 * Register the insertion selector route.
	 *
	 * @since 2.4.8
	 */
	public static function register_selector_routes() {
		register_rest_route(
			'webberzone/v1',
			'/snippet-selector',
			array(
				array(
					'methods'             => \WP_REST_Server::READABLE,
					'callback'            => array( __CLASS__, 'get_selector_items' ),
					'permission_callback' => array( __CLASS__, 'selector_permissions_check' ),
					'args'                => array(
						'search'  => array(
							'type'              => 'string',
							'sanitize_callback' => 'sanitize_text_field',
						),
						'include' => array(
							'type'              => 'integer',
							'sanitize_callback' => 'absint',
						),
					),
				),
			)
		);
	}

	/**
	 * Check permission to list snippets for insertion.
	 *
	 * @since 2.4.8
	 *
	 * @return true|\WP_Error
	 */
	public static function selector_permissions_check() {
		if ( ! is_user_logged_in() || ! current_user_can( 'edit_posts' ) ) {
			return new \WP_Error( 'rest_forbidden', __( 'You are not allowed to insert snippets.', 'add-to-all' ), array( 'status' => rest_authorization_required_code() ) );
		}

		return true;
	}

	/**
	 * Return selector metadata for snippets the current user may insert.
	 *
	 * @since 2.4.8
	 *
	 * @param \WP_REST_Request $request REST request.
	 * @return \WP_REST_Response
	 */
	public static function get_selector_items( $request ) {
		$search     = (string) $request->get_param( 'search' );
		$include_id = absint( $request->get_param( 'include' ) );
		$items      = array();

		foreach ( Functions::get_selector_snippets( $search, $include_id ) as $snippet ) {
			$items[] = Functions::get_selector_item( $snippet );
		}

		return rest_ensure_response( $items );
	}

	/**
	 * Check permission to list snippets.
	 *
	 * @since 2.4.8
	 *
	 * @param \WP_REST_Request $request REST request.
	 * @return true|\WP_Error
	 */
	public function get_items_permissions_check( $request ) {
		if ( ! current_user_can( 'manage_options' ) ) {
			return new \WP_Error( 'rest_forbidden', __( 'You are not allowed to access snippets.', 'add-to-all' ), array( 'status' => rest_authorization_required_code() ) );
		}

		return parent::get_items_permissions_check( $request );
	}

	/**
	 * Check read permission, including for individually requested or embedded snippets.
	 *
	 * @since 2.4.8
	 *
	 * @param \WP_Post $post Snippet.
	 * @return bool
	 */
	public function check_read_permission( $post ) {
		return current_user_can( 'manage_options' ) && parent::check_read_permission( $post );
	}
}
