=== WebberZone Snippetz - Header, Body and Footer manager ===
Tags: code, snippets, html, css, javascript
Contributors: Ajay, webberzone
Donate link: https://webberzone.com/go/donate-wz
Stable tag: 2.4.7
Requires at least: 6.7
Tested up to: 7.2
Requires PHP: 7.4
License: GPLv2 or later

The ultimate snippet manager for WordPress. Create and manage custom HTML, CSS, or JS code snippets and control where and when they are displayed.

== Description ==

Do you want to customize your site with code but don't want to edit your theme files or worry about losing your changes when you switch themes? Do you want to add analytics, site verification, custom CSS, or any other code to your site without using multiple plugins? Do you want complete control over where and when you display your code snippets on your site?

If you answered yes to any of the above questions, WebberZone Snippetz is the perfect plugin!

[WebberZone Snippetz](https://webberzone.com/plugins/add-to-all/) (formerly Add to All) is a simple yet powerful plugin that allows you to create and manage custom snippets of HTML, CSS, or JS code and add them to your header, footer, content, or feed. You can also choose where and when to display your snippets based on criteria such as post IDs, post types, categories, tags, and more.

WebberZone Snippetz comes with out-of-the-box support for Google Analytics and Statcounter. It lets you easily add meta tags to verify your site with Google, Bing, and Pinterest.

WebberZone Snippetz also enhances your site's feed with a copyright notice and a link to the post. It also comes with many actions and filters to extend its functionality.

Here are some of the key features of WebberZone Snippetz:

* Create custom snippets with HTML, CSS or JS code
* Add snippets to your header, footer, content or feed
* Choose where and when to display your snippets based on post IDs, post types, categories, tags, and more
* Support for Google Analytics and Statcounter
* Site verification for Google, Bing and Pinterest
* No need to edit theme files or lose changes when switching themes

WebberZone Snippetz is the ultimate snippet manager for WordPress users who want to customize their site with code. Download it today and see the difference!


== Installation ==

= WordPress install =
1. Navigate to Plugins within your WordPress Admin Area

2. Click "Add new" and in the search box enter "Snippetz" and select "Keyword" from the dropdown

3. Find the plugin in the list (usually the first result) and click "Install Now"

= Manual install =
1. Download WebberZone Snippetz from the WordPress plugin repository.
2. Go to Plugins > Add New in your WordPress dashboard and click Upload Plugin.
3. Browse to the zip file that contains the plugin files and upload it.
4. Activate the plugin through the Plugins menu in WordPress.
5. Go to Settings > WebberZone Snippetz to configure the plugin options.


== Frequently Asked Questions ==

If your question isn't listed here, please post a comment at the [WordPress.org support forum](https://wordpress.org/support/plugin/add-to-all). I monitor the forums on an ongoing basis. If you're looking for more advanced **paid** support, please see [details here](https://webberzone.com/support/).

If you would like a feature to be added, or if you already have the code for the feature, you can let me know by [posting in this forum](https://wordpress.org/support/plugin/add-to-all) or creating an issue in the [Github repository](https://github.com/ajaydsouza/add-to-all/issues).

= How do I create a snippet? =

To create a snippet, go to Snippets > Add New in your WordPress dashboard. Give your snippet a title and enter your code in the editor. Follow the steps in the WebberZone Snippetz meta box to configure where the code snippet should display.

= How do I add a snippet to my site? =

To add a snippet to your site, go to Snippets > All Snippets in your WordPress dashboard. Find the snippet you want to add and click on Edit. Under the Display Options meta box, you can choose where you want to display your snippet (header, footer, content or feed) and when you want to display it (always or based on certain criteria). You can also set a priority for your snippet if you have multiple snippets in the same location.

= Can authors and editors insert snippets? =

Yes. **Allow non-admin users to insert this snippet** is on by default for new and existing snippets. Authors and editors can then select published, enabled snippets in the Snippetz block and the Classic Editor Insert Snippet button. The selector shows the snippet ID and title only. Administrators still create, edit, and delete snippets.

Turn the setting off to omit that snippet from non-admin insertion controls. Existing saved blocks, automatic placement, and manually entered `[ata_snippet]` shortcodes keep working if the snippet is otherwise visible. The insertion controls are not a full access-control boundary for shortcodes typed by hand.

= How do I use Google Analytics with WebberZone Snippetz? =

To use Google Analytics with WebberZone Snippetz, go to Settings > WebberZone Snippetz in your WordPress dashboard. Under the Google Analytics tab, enter your Google Analytics tracking ID and enable tracking for your site.

Currently, WebberZone Snippetz only supports Google Analytics 4 code implementation.

= How do I use site verification with WebberZone Snippetz? =

To use site verification with WebberZone Snippetz, go to Settings > WebberZone Snippetz in your WordPress dashboard. Under the Site Verification tab, enter your verification codes for Google, Bing and Pinterest and save the changes.

= How do I add custom CSS code to my site? =

To add custom CSS code to your site, go to Snippets > Add New in your WordPress dashboard. Give your snippet a title and enter your CSS code in the editor. Choose CSS from the dropdown menu and select Header as the location. You can also choose when to display your CSS code based on certain criteria.

= How can I report security bugs? =

You can report security bugs through the Patchstack Vulnerability Disclosure Program. The Patchstack team help validate, triage and handle any security vulnerabilities. [Report a security vulnerability.](https://patchstack.com/database/wordpress/plugin/add-to-all/vdp)

== Screenshots ==

1. Snippets Manager

== Other Notes ==

WebberZone Snippetz is one of the many plugins developed by WebberZone. Check out our other plugins:

* [Contextual Related Posts](https://wordpress.org/plugins/contextual-related-posts/) - Display related posts on your WordPress blog and feed
* [Top 10](https://wordpress.org/plugins/top-10/) - Track daily and total visits on your blog posts and display the popular and trending posts
* [Knowledge Base](https://wordpress.org/plugins/knowledgebase/) - Create a knowledge base or FAQ section on your WordPress site
* [Better Search](https://wordpress.org/plugins/better-search/) - Enhance the default WordPress search with contextual results sorted by relevance
* [WebberZone Link Warnings](https://wordpress.org/plugins/webberzone-link-warnings/) - Add accessible warnings for external links and target="_blank" links
* [Auto-Close](https://wordpress.org/plugins/autoclose/) - Automatically close comments, pingbacks and trackbacks and manage revisions

== Changelog ==

= 2.5.0 =

**Added**

* Per-snippet setting that lets authors and editors insert a snippet. Defaults to on.

**Security**

* Restricted snippet REST reads to users who can manage settings.
* Limited the insertion selector to snippet ID, title, and type for users who can edit posts.
* Excluded password-protected and non-public snippets from automatic placement and shared CSS and JavaScript files.

**Fixed**

* Invalid settings imports now leave saved settings intact.

= 2.4.7 =

**Changed**

* Settings reset confirmations now use accessible dialogs.

**Fixed**

* Pressing Enter in the setup wizard went to the previous step instead of advancing.
* Settings links with a `tab` parameter opened the first tab instead.
* Settings tab scripts could break tabbed fields on post edit screens.
* Some settings screen text, including search messages, could not be translated.
* Screen readers did not announce labels for some meta box fields and option groups.

= 2.4.6 =

**Security**

* Password-protected snippets are not rendered to visitors who cannot edit them.


= 2.4.5 =

Release date: 21 November 2026

**Added**

* Save Changes button in the settings navigation.

**Fixed**

* Backslashes were stripped from settings values when they were saved.
* A single-value setting that received an array, for example from a modified form submission, could trigger a PHP error on save.

= 2.4.4 =

Release date: 3 November 2026

**Security**

* Hardened snippet rendering in blocks and shortcodes.

**Fixed**

* `[ata_reading_time]` with `wpm="0"` caused a fatal error.

= 2.4.3 =

Release date: 8 October 2026

**Fixed**

* Settings field labels were not linked to their fields, so clicking a label did not focus the field and screen readers did not announce the label.
* `ata_update_option()` and `ata_delete_option()` failed with a PHP error when the stored settings option was not an array.

= 2.4.2 =

Release date: 10 September 2026

**Changed**

* Setting defaults are now resolved from a single lightweight list instead of building every settings field, so reading an option early in the page load no longer risks loading translations too early.

**Security**

* Hardened textarea sanitization in the Settings API.
* Settings values are now sanitized against their field type on import, including previously unhandled field types.

**Fixed**

* Fixed the `ata_settings_defaults` filter being ignored when a default was read outside the admin area.
* Fixed settings on a multisite network reading another site's values in the same request after a `switch_to_blog()` call, such as during network activation.
* Fixed the settings wizard silently dropping repeater field rows on save.
* Fixed PHP 8.6 compatibility notices from `trim()`/`ltrim()`/`rtrim()` calls without an explicit character list.

= 2.4.1 =

Release date: 9 August 2026

**Added**

* Settings search box that filters settings across all tabs as you type.
* Default value shown alongside each setting.

**Changed**

* Tested with WordPress 7.1. Raised the minimum supported WordPress version to 6.7.
* Refreshed the settings screen with vertical tabs and toggle-switch checkboxes (WebberZone Settings API v2.11.0).
* Versioned the admin settings and banner stylesheets against the plugin version so browsers pick up changes immediately.
* Switching settings tabs scrolls smoothly back to the top of the page.

**Fixed**

* The admin banner extended past the right edge of the settings page and overlapped the tab content.
* The default value label was wrong for select and radio options whose value is an empty string.

= 2.4.0 =

Release date: 6 July 2026
Release post: https://webberzone.com/announcements/snippetz-v2-4-0/

**Added**

* Insert Snippet button in the Classic Editor for selecting and inserting a snippet shortcode.

= Earlier versions =

For the changelog of earlier versions, please refer to the [releases page on GitHub](https://github.com/WebberZone/add-to-all/releases).

== Upgrade Notice ==

= 2.5.0 =
Tightens snippet visibility, preserves settings when an import fails, and adds a per-snippet control for author and editor insertion. If you use combined assets, regenerate them from Snippetz Tools.
