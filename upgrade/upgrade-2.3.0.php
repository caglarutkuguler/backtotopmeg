<?php
/**
 * @author    MEG Venture <info@megventure.com>
 * @copyright 2019-2026 MEG Venture & Consulting Ltd.
 * @license   https://opensource.org/licenses/MIT MIT License
 */
if (!defined('_PS_VERSION_')) {
    exit;
}

/**
 * 2.3.0: the reading progress ring. Off until the merchant switches it on, so the button looks
 * exactly as before after the update. The caches are cleared because the script and the styles changed.
 *
 * @param Module $module
 *
 * @return bool
 */
function upgrade_module_2_3_0($module)
{
    if (Configuration::get('BTTM_PROGRESS') === false) {
        Configuration::updateValue('BTTM_PROGRESS', 0);
    }
    if (Configuration::get('BTTM_PROGRESS_COLOR') === false) {
        Configuration::updateValue('BTTM_PROGRESS_COLOR', '#25B9D7');
    }
    if (method_exists('Tools', 'clearSmartyCache')) {
        Tools::clearSmartyCache();
    }
    if (method_exists('Media', 'clearCache')) {
        Media::clearCache();
    }

    return true;
}
