<?php
/**
 * Snippet visibility regressions.
 *
 * @package WebberZone\Snippetz
 */

/**
 * The snippet shortcode must only reveal snippets the visitor may see.
 *
 * @group security
 */
class Test_ATA_Snippet_Access extends WP_UnitTestCase {

	/**
	 * Create a snippet.
	 *
	 * @param string $status Post status.
	 * @param string $type   Post type.
	 * @return int
	 */
	private function snippet( $status, $type = 'ata_snippets' ) {
		return self::factory()->post->create(
			array(
				'post_type'     => $type,
				'post_status'   => 'protected' === $status ? 'publish' : $status,
				'post_password' => 'protected' === $status ? 'secret' : '',
				'post_content'  => '<p>snippet-marker</p>',
			)
		);
	}

	/**
	 * Visitors see published snippets only; ordinary posts are never pulled in.
	 *
	 * @dataProvider provider
	 *
	 * @param string $status   Post status.
	 * @param string $type     Post type.
	 * @param string $role     User role, empty for a logged-out visitor.
	 * @param bool   $expected Whether the marker is rendered.
	 */
	public function test_shortcode_visibility( $status, $type, $role, $expected ) {
		$id = $this->snippet( $status, $type );
		wp_set_current_user( $role ? self::factory()->user->create( array( 'role' => $role ) ) : 0 );

		$html = do_shortcode( '[ata_snippet id="' . $id . '"]' );

		$this->assertSame( $expected, false !== strpos( $html, 'snippet-marker' ) );

		// The same visibility rule applies to automatic placement, except that
		// previews available only to administrators must never be auto-inserted.
		update_post_meta( $id, '_ata_add_to_header', 1 );
		update_post_meta( $id, '_ata_include_on_posttypes', 'post' );
		$target = self::factory()->post->create();
		$this->go_to( get_permalink( $target ) );
		$automatic = \WebberZone\Snippetz\Snippets\Functions::get_snippets_content_by_location( 'header' );

		$this->assertSame( 'publish' === $status && 'ata_snippets' === $type, false !== strpos( $automatic, 'snippet-marker' ) );
	}

	/**
	 * Cases.
	 *
	 * @return array
	 */
	public function provider() {
		return array(
			'published to a visitor'         => array( 'publish', 'ata_snippets', '', true ),
			'password-protected to a visitor' => array( 'protected', 'ata_snippets', '', false ),
			'draft to a visitor'             => array( 'draft', 'ata_snippets', '', false ),
			'draft to a subscriber'          => array( 'draft', 'ata_snippets', 'subscriber', false ),
			'draft to an administrator'      => array( 'draft', 'ata_snippets', 'administrator', true ),
			'ordinary private post'          => array( 'private', 'post', 'subscriber', false ),
			'ordinary published post'        => array( 'publish', 'post', '', false ),
		);
	}
}
