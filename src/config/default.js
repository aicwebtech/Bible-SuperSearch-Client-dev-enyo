var defaultConfig = {
    'target': 'biblesupersearch_container',             // id of HTML div tag
    "apiUrl": "https://api.biblesupersearch.com",       // URL to Bible SuperSearch API
    "apiKey": null,                                     // API access key
    "defaultBible": "kjv",                              // Default Bible selected in first Bible selector
    "bibleGrouping": 'language',                        // Default Bible list grouping
    "bibleSorting": 'rank|name',                        // Default Bible list sorting
    "bibleDefaultLanguageTop": false,                   // Default Bible list sorting
    "languageSelectionEnable": true,                    // Enable Language selection
    "defaultLanguage": "en",                            // (future) Default Language 
    "enabledBibles": [],                                // Order indicates order Bibles will appear
    "interface": "twentytwenty",                        // Bible SuperSearch skin / interface
    "useJSONP": false,                                  // (Future) Use JSONP for cross-site API calls
    "pageScroll": 'instant',
    "pageScrollTopPadding": 0,
    "swipePageChapter": false,
    "arrowKeysPageChapter": false,
    "textDisplayDefault": 'passage',
    "parallelBibleStartSuperceedsDefaultBibles": false,
    "parallelBibleCleanUpForce": false,                 // Whether to remove Bible selections above the limit when the parallel Bible limit is dynamically lowered
    "parallelBibleLimitByWidthEnable": false,            // Enables the parallel Bible limit by width feature (parallelBibleLimitByWidth is ignored unless this is true)
    "parallelBibleLimitByWidth": false,                 // Parallel Bible limits by screen width; see config-example.js.  Requires parallelBibleLimitByWidthEnable
    'contextLinksAsButtons': true,                      // Whether to show context links as buttons (ie Copy, Share, Context, Cross References) (default: true)
    'landingReferenceDefault': false,
    'landingQueryString': null,                         // Default query string to use when the form is first loaded, overrides "landingReference".  Used on the initial load only; a leading '#' is optional.  (Default: '')
    'landingQueryParam': null,                          // Name of the URL query parameter that delivered landingQueryString (ie 'q' for '?q=/p/kjv/Romans/3').  Once the route loads, the parameter is replaced by the equivalent URL hash.  (Default: taken from a '?q=' style baseShareUrl, if any)
    'baseTitle': null,                                  // Base title for the page, shown in browser title bar.  (Default is current title of the page.)
    'baseShareUrl': null,                               // Base URL for the page, used for sharing links.  The route is appended after the URL's '#' (added, and anything already past it dropped, as needed) or after a trailing '?q=' parameter.  (Default is current URL of the page.)
    'hoverDelayThreshold': 500,
    'strongsDialogSearchLink': false,
    'strongsDictionaryDefault': '_bible',              // Default user setting for the Strong's dictionary: '_bible' (Bible default), '_language' (language default), or a dictionary module
    'limitSearchManual': false,
    'legacyManual': false,
    'strongsOpenClick': 'mobile',
    'sideSwipeNavHideThresholdTop': 0,
    'sideSwipeNavHideThresholdBottom': 0,
    'useNavigationShare': 'never',
    'historyLimit': 50,
    'bookmarkLimit': 20,
    'testOnLoad': false,
    'testVerbose': false,
    'resultsList': false,
    'resultsListClickScroll': false,
    'changeLanguageClearForm': true,
    'saveUserSettings': false,
    'omitUserLanguage': false,
    'saveUserSettingsManual': false,                   // Whether to require user to save their settings manually (ie via a button)
    'saveUserBibleSelections': false,                  // Whether to save user's selected Bibles with user settings
    'audioBible': false,                               // Enables audio Bible features
    'audioBibleApi': 'biblesupersearch',               // Audio Bible API to use
    'audioBibleApiKey': null,                          // Audio Bible API key
    'audioBibleDisplay': 'threshold',                  // Audio Bible display style: 'narrow' or 'wide' or 'threshold'
    'audioBibleDisplayThreshold': 3,                   // Width threshold for audioBibleDisplay 'threshold' option
    'crossReferenceEnable': false,                     // Enables cross references globally when API feature is available
    'crossReferenceShowDefault': 'toggle',             // Default user setting: hidden | toggle | show
    'crossReferenceFormatDefault': 'auto',             // Default user setting for cross reference list layout: compact | auto | expand
    'crossReferenceLinkIncludeParent': false,          // When true, prepend the "from" (parent) reference first to each cross reference link and "Open All" link
    'crossReferenceLinkNewTab': false,                 // When true, open cross reference links in a new browser tab
    'disableCache': false,                             // When TRUE, breaks cache on API calls (appends random param); FALSE allows caching
    'hideUnavailableBooks': true,                      // Hide books not contained in the selected Bible(s) from book dropdowns and reference autocomplete (e.g. hide OT books when only NT-only Bibles are selected)
    'gospelButton': 'none',                            // Gospel button mode: none (hidden) | verses (load gospelVerses in selected Bible(s)) | url (link to gospelButtonUrl)
    'gospelVerses': [                                  // Passages loaded by the Gospel button when gospelButton = 'verses'
        'Romans 3:23', 
        'Isaiah 59:2',
        'Matthew 5:28',
        '1 John 3:15', 
        'Isaiah 64:6',
        '2 Thessalonians 1:8',
        'Revelation 20:15',
        'Romans 6:23', 
        'Romans 5:8', 
        'John 3:16 - 18',
        'John 10:17 - 18',
        'Isaiah 1:18',
        '2 Peter 3:9',
        'Titus 1:2',
        '1 Thessalonians 5:9',
        'John 8:12',
        'Ephesians 2:8 - 9',
        'Romans 3:27 - 28',
        '1 John 5:13',
        'Acts 3:19',
        'Romans 10:9, 13',
        'John 3:36',
        'John 6:47',
        'John 8:31 - 32',
        'Acts 4:12',
        'John 14:6',
        'John 10:9'
    ].join('; '),   
    'gospelButtonUrl': null,                           // Outside URL the Gospel button links to when gospelButton = 'url'

    _urlDefaultNotice: function() {
        if(window.console) {
            console.log('----------------------------------------------------------------------');
            console.log('NOTE TO WEBMASTER: You are using the primary Bible SuperSearch API.');
            console.log('This requires a connection between your website and ours.');
            console.log('We recommend installing the Bible SuperSearch API on your website.');
            console.log('For details, please visit: https://www.biblesupersearch.com/api');
            console.log('Download for FREE: https://www.biblesupersearch.com/downloads/');
            console.log('----------------------------------------------------------------------');
            console.log();
        }
    },
    _urlLocalNotice: function() {
        if(window.console) {
            console.log('Congratulations, you are successfully using your own instance of the Bible SuperSearch API!');
        }
    },
    _downloadDisabledNotice: function() {
        if(window.console) {
            console.log('----------------------------------------------------------------------');
            console.log('NOTE TO WEBMASTER: Your Bible SuperSearch API instance has Bible downloads disabled.');
            console.log('Please enable this, otherwise important features such as the downloads dialog won\'t work.');
            console.log('----------------------------------------------------------------------');
            console.log();
        }
    }
};

module.exports = defaultConfig;