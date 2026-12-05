var biblesupersearch_config_options = {
   
    
    // URL of Bible SuperSearch API         (string)
    //      Note:  You can install the Bible SuperSearch API on your own server
    //             If you do, you will need to change this
    //             Default: https://api.biblesupersearch.com
    
    "apiUrl": "https://api.biblesupersearch.com",


    // API Key, if needed.  (Not required.)
    "apiKey": '',

    // Language code for user interface language
    // If language selected is not supported, English will display
    // Supported language:
    // * en : English
    // * es : Español / Spanish
    // * et : Eesti / Estonian
    // * fr: Français / French
    // * fr: हिन्दी, हिंदी / Hindi
    // * lv: Latviešu / Latvian
    // * ro: Română / Romanian
    // * ru: Русский / Russian
    // * zh_TW: 繁體中文 / Chinese - Traditional
    // * zh_CN: 简体中文 / Chinese - Simplfied

    'language' : 'en',

    // Languages available to be viewed / selected by user
    // Comment out to show all available languages.
    // See supported languages above
    'languageList': ['en', 'ru', 'lv', 'es'],

    // Enable Language selection
    // If false, the language will be set to the value above, and not changeable
    'languageSelectionEnable': true,

    // Common words not allowed as search terms for each language.  
    'commonWords': {
        'en': ['a', 'an', 'the'],
    },

    // Bible books language source
    // 'ui': Display book names in language selected in UI (Reccomended) (Default)
    // 'bible' : Display book names in language of First selected Bible (Legacy - was never fully implemented)
    'bibleBooksLanguageSource': 'ui', 


    // Default Bible(s)                        (string, comma-separated string, or array of strings)
    //
    //      Automatically selected in first Bible selector
    //      Must be the 'module' of the desired Bible version
    //      See the API documentation for a list of available Bibles
    //          https://api.biblesupersearch.com/documentation
    
    "defaultBible": "kjv",    
    
    // Default Bibles by Language (v6.1)           
    //    (object of strings, comma-separated strings, or arrays of strings)
    //     Default Bibles by UI language
    //     If no Bibles for the selected language, the defaultBible will be used
    "defaultBiblesByLanguage": {
        // 'en': ['kjv', 'bishops', 'web', 'net'], // array of strings
        // 'ru': 'synodal', // string
        // 'lv': 'lv_gluck_8,kjv', // comma-separated string
        // 'es': 'rvg',
        // 'fr': 'martin',
        // 'de': 'luther',
        // 'it': 'diodati'
    },
    
    // Default Bible(s)                    (array of strings)
    
    // Enabled Bibles                       (array of strings)
    //
    //      List of Bible 'modules' to show in the Bible selectors
    //      Comment out to enable all Bibles available
    //      Order indicates order Bibles will appear
    //      See the API documentation for a list of available Bibles
    //          https://api.biblesupersearch.com/documentation

    // "enabledBibles": ["kjv", "tr", "bishops"], 

    // Bible Change Update Navigation (v5.3)
    // Whether to update navigation (ie paging and browsing buttons) immediately when the selected 
    // Bible(s) are changed to reflect the new Bible selections.
    // Otherwise, the navication will not update until the search or look up is performed.
    "bibleChangeUpdateNavigation": false,

    // Hide Unavailable Books (v6.2)
    // When TRUE, books that are not contained in the currently selected Bible(s) are hidden from the
    // book dropdowns and the reference autocomplete. For example, if only New-Testament-only Bibles
    // are selected, the Old Testament books are hidden (Matthew becomes the first book). When multiple
    // Bibles are selected, a book is shown if ANY selected Bible contains it.
    // Set to FALSE to always show all 66 books regardless of the selected Bible(s).
    'hideUnavailableBooks': true,

    // Clear the form if the user changes the language
    'changeLanguageClearForm': true,

    // Bible List Grouping
    // Options: 
    // 'language' - Group by language (endonym) (Not supported if API version is < 4.2, and will fall back to English name)
    // 'language_english' - Group by language's English name
    // 'language_and english' - Group by language (endonym), with language's English name
    //  'none' - no grouping
    "bibleGrouping": 'language',          

    // Bible List Sorting
    // Specified as a string of options, separated by |
    // Options:
    // 'name' - Bible full name
    // 'shortname' - Bible short name
    // 'lang_name' - Language (endonym)
    // 'lang_name_english' - Language (English name)
    // 'rank' - Rank / Sort Order specified on API

    // Default: 'rank|name',
    "bibleSorting": 'rank|name',       

    // If bible list is being sorted or grouped by language, 
    // this places the default langauge at top of Bible list.
    "bibleDefaultLanguageTop": false,

    // If the parallel Bible limit is dynamically changed (ie by an expanding interface, or by limits set by parallelBibleLimitByWidth below)
    // should we remove Bible selections above the new limit?
    'parallelBibleCleanUpForce': false,

    // When true, the "verses from this Bible have been included for comparison" errors won\'t show. 
    // (since v 5.6.20)
    'parallelSearchErrorSuppress': false,

    // When true, uses will be able to decide whether to show the "verses from this Bible have been included for comparison" errors
    // If true, parallelSearchErrorSuppress will be the default value
    // (since v 5.6.20)
    'parallelSearchErrorSuppressUserConfig': false, 

    // Enables the parallel Bible limit by width feature
    'parallelBibleLimitByWidthEnable': false,

    // Controls the number of parallel Bibles available based on screen width
    // set to false to completely disable.
    // minWidth and maxBibles must be in ascending order across each config, otherwise the entire config is ignored
    "parallelBibleLimitByWidth": [
        // {
        //     'minWidth': 0,       // Minimum width, in pixels.  Default: 0,
        //     'maxBibles': 2,     // Maximum number of parallel Bible selectors displayed.  Default: 1.
        //     'minBibles': 1,     // Minimum number of parallel Bible selectors displayed.  Default: 1.
        //     'startBibles': 1    // Number of parallel Bible selectors to be displayed when first page first loaded.  Default: 1.
        // },
        // {
        //     'minWidth': 250, 
        //     'maxBibles': 3,
        //     'minBibles': 1,
        //     'startBibles': 1
        // },
        // {
        //     'minWidth': 500, 
        //     'maxBibles': 4,
        //     'minBibles': 1,
        //     'startBibles': 2
        // },        
        // {
        //     'minWidth': 1000, 
        //     'maxBibles': 6,
        //     'minBibles': 2,
        //     'startBibles': 2
        // },
        // {
        //     'minWidth': 1500, 
        //     'maxBibles': 'max',   // 'max' presents the maximim parallel Bibles allowed by the selected skin
        //     'minBibles': 2,
        //     'startBibles': 4
        // },
    ],

    // If true, the number of parallel Bible selectors displayed initially ALWAYS equals the start Bibles number
    // Regardless to the number of Bibles selected as default
    // parallelBibleLimitByWidthEnable must be true for this to have any effect
    'parallelBibleStartSuperceedsDefaultBibles': false,

    // Include Testament ("Old Testament" or "New Testament") in some references
    "includeTestament": false,  // true or false   

    // Landing Reference(s), 
    // Any valid Bible reference, ie 'John 3:16; Romans 3:23; Genesis 1'
    // When app is first loaded, these reference(s) will automatically be retrieved
    // Form will remain blank, and URL will not change.
    "landingReference": '',

    // If a search is executed with no search keywords or references, should we use the landing passage?
    'landingReferenceDefault': false,

    'landingQueryString': '', // Default query string to use when the form is first loaded, overrides "landingReference".
                              // Used on the initial load only; a leading '#' is optional.  (Default: '')

    'landingQueryParam': null, // Name of the URL query parameter that delivered landingQueryString (ie 'q' for '?q=/p/kjv/Romans/3').
                               // Once the route loads, the parameter is replaced by the equivalent URL hash, so in-app links and
                               // the Back button work.  (Default: taken from a '?q=' style baseShareUrl, if any)

    'baseTitle': null, // Base title for the page, shown in browser title bar.  (Default is current title of the page.)
    
    'baseShareUrl': null, // Base URL for the page, used for sharing links.  The route is appended after the URL's '#'
                          // (added, and anything already past it dropped, as needed) or after a trailing '?q='
                          // parameter.  (Default is current URL of the page.)
    
    // Autocomplete Settings

    // Whether to enable auto-complete
    "autocompleteEnable": false,

    // Minimum characters for autocomplete to be triggered
    "autocompleteThreshold": 2,

    // Whether to match anywhere in the given option / Book name
    // If false, we only match at the beginning of the name
    "autocompleteMatchAnywhere": true,

    // Maximum number of autocomplete options to show at once.
    "autocompleteMaximumOptions": 10,

    // Show hidden shortcuts (ie End Times)
    "shortcutsShowHidden": false,

    // Bible SuperSearch skin / interface   (string)
    //      Select an interface below by uncommenting the one that you want to use
    //      For a complete list, please see our demo page
    //          http://www.biblesupersearch.com/skins/
    
    "interface": "Expanding",   

        // Expanding interfaces
        //      Modern interfaces with a minimal amounts of fields showing initially, but can be expanded to show more
            
            // Basic expanding form - new default form
            // "interface": 'Expanding',

            // Expanding form having larger text entry boxes
            "interface": 'ExpandingLargeInput',

        // Bible Browsing / reading interfaces.
        //      Modern interfaces designed for reading and browsing the Bible.
        //      These only have a minimal amount of fields, and no search fields.
            // Has a down selector to select book, then chapter.
            // "interface": 'BrowsingBookSelector',            
            // Has a down selector to select book, then chapter.  Fields presented horizontally.
            // "interface": 'BrowsingBookSelectorHorizontal',

            // Lists out all the books
            // "interface": 'BrowsingBookList,


        // Minimal interfaces
        //      Forms with very few elements
        
            // Minimal - Minimal
            //      Form with only a text input and a submit button
            // "interface": 'Minimal',
            
            // Minimal form with Bible selector (varying size)
            // "interface": 'MinimalWithBible',  

            // Minimal form with Bible selector (Wide but varying size)
            // "interface": 'MinimalWithBibleWide',
            
            // Minimal form with Bible selector (always short)
            // "interface": 'MinimalWithShortBible',

            // Minimal with Parallel Bible
            //      Has only text input, multiple Bible selector and submit button 
            // "interface": 'MinimalWithParallelBible',
            
            // Minimal Go Random
            //      Has only text input, submit button and random chapter button
            // "interface": 'MinimalGoRandom',
            
            // Minimal Go Random with Bible
            //      Has only text input, single Bible selector, submit button and random chapter button
            // "interface": 'MinimalGoRandomBible',

            // Minimal Go Random with Parallel Bible
            //      Has only text input, multiple Bible selector, submit button and random chapter button
            // "interface": 'MinimalGoRandomParallelBible',            


        // Classic forms - migrated from legacy

            // Classic - Classic (alias of 'Classic User Friendly 2')
            // "interface": 'Classic',
            
            // Classic User Friendly 1
            // "interface": 'ClassicUserFriendly1',     

            // Classic User Friendly 2
            // "interface": 'ClassicUserFriendly2', 

            // Classic Parallel 2
            // "interface": 'ClassicParallel2',
            
            // Classic Advanced 
            //      Advanced form used by classic forms
            // "interface": 'ClassicAdvanced',

        // Custom Forms and Interfaces - made per customer request
        
            // Classic User Friendly 2 with Book Selector
            // "interface": 'CustomUserFriendly2BookSel', 

    // (End interface options)

    // hide format buttons when there is no active search
    "formatButtonsToggle": true,

    // Which formating buttons to use?
    //      default - for skin default
    //      Classic - (legacy classic icons from v2 - deprecated)
    //      Stylable - Pure HTML / CSS buttons that are readily stylable
    //      StylableNarrow - Stylable buttons wrapped onto multiple lines even on wide screens
    //      StylableMinimal - A minimal set of stylable buttons, with an settings dialog containging the rest of the settings
    //      none - Format buttons disabled, never show
    "formatButtons": 'default',        

    // How to display extra buttons?
    //      Extra buttons include help, SOS dialog, download dialog
    //      default for skin default
    //      format - Display with format buttons 
    //      separate - Display separatly on the form (some interfaces don't support this)
    //      none - do not display at all
    //      Note: for backward compatiblity, if extraButtonsSeparate is provided, that value will be used and this will be ignored.
    //          (extraButtonsSeparate must be //commented out below for this to work.)
    "extraButtonsDisplay": 'default',       

    // (Deprecated, use extraButtonsDisplay) Display extra buttons seprately from format buttons?
    //      Extra buttons include help, SOS dialog, download dialog
    //      'default' for skin default
    //      true
    //      false
    //      none - do not display at all
    // "extraButtonsSeparate": 'default',                         

    // Gospel button
    // Displayed as the first of the extra buttons
    //      none - button hidden
    //      verses - loads the passages in gospelVerses (below) in the currently selected Bible(s)
    //      url - button is a link to the outside URL given in gospelButtonUrl (below)
    "gospelButton": 'verses',

    // Passages loaded by the Gospel button when gospelButton = 'verses'
    // Set to null or '' for a default long set of verses.
    "gospelVerses": null,

    // Outside URL the Gospel button links to when gospelButton = 'url'  (Opens in a new tab)
    "gospelButtonUrl": null,
    
    // Context Help Below Item
    // Whether to show contextual help below (or inline / relatively-positioned) to the item it's describing.  
    // Otherwise, it will be shown in a popup tooltip near the item (Default).
    'contextHelpInline': false,

    // Which navigation buttons to use?
    //      default for skin default
    //      Classic
    //      Stylable
    "navigationButtons": 'default',      

    // Which pager to use?
    //      default for skin default
    //      Classic
    //      Clean
    "pager": 'default',      

    // Whether to show context links as buttons (ie Copy, Share, Context, Cross References) (default: true)
    'contextLinksAsButtons': true,  

    // Whether to show a list of all results (5.7)
    'resultsList': false,   

    // Whether to scroll to results list item when clicking on it (5.7)
    'resultsListClickScroll': false,   

    // Page Scroll 
    //      When the page loads or query executes, 
    //      how to scroll the page up to top of results
    //      instant (default)
    //      smooth
    //      none (no scroll)
    'pageScroll' : 'instant',                   

    // Page Scroll Top Padding (Desktop / Global)
    //      When page scrolls, scroll down by this amount 
    //      Usefull to prevent hiding behind menus, ect
    'pageScrollTopPadding': 0,           

    // Page Scroll Top Padding (Mobile)
    //      Page Scroll Top Padding for mobile devices
    //      Overrides pageScrollTopPadding
    'pageScrollTopPaddingMobile': 0,         
    
    // Default Text Display.
    // Users can change this via general settings or copy settings
    // Options: paragraph, passage, verse, verse_passage
    'textDisplayDefault': 'passage',

    // Audio Bible setting
    'audioBible': true,     // Enables audio Bible (default: false)

    // Audio Bible API to use (default: 'biblesupersearch')
    //      Options: 'biblesupersearch', 'murfai_stream', 'murfai', 'elevenlabs', 'openai'
    // 
    //      Note: For APIs other than "biblesupersearch" 
    //          1) require an API key
    //          2) are experimental, not supported, and subject to change or removal
    //          3) Are NOT recommended as the API key will be sent through the request and can be seen by users!
    'audioBibleApi': 'biblesupersearch', 
    
    'audioBibleApiKey': null, // Audio Bible API key (default: null, not needed for 'biblesupersearch' API)
                              // Warning: For APIs other than 'biblesupersearch', your API key will be visible to users!
                              // We recommend using the 'biblesupersearch' API whenever possible.
    
    // How to display audio Bible controls
    // Options:  (default: 'threshold')
    //  'narrow' - Narrow: In Bible column only - Always show audio Bible controls in Bible column (may have display issues if many parallel Bibles selected)
    //  'wide' - Wide:  show audio Bible controls across the entire passage section
    //  'threshold' - Narrow when number of parallel Bibles is below threshold, otherwise show wide across passage
    'audioBibleDisplay': 'threshold', // How to display audio Bible controls
    
    // Parallel Bible Threshold for audioBibleDisplay = 'threshold'.  
    // When threshold is met or exceeded, display wide audio controls
    'audioBibleDisplayThreshold': 3, 

    // Cross references feature (BSS-158)
    // When false, cross references are fully disabled and no cross_references query parameter is sent.
    // When true, cross references are available if enabled by the API statics feature flag.
    'crossReferenceEnable': false,

    // Default user display mode for cross references.
    // Options: 'hidden' | 'toggle' | 'show'
    'crossReferenceShowDefault': 'toggle',

    // Default user setting for the cross reference list layout.
    // 'compact': always a compact horizontal list
    // 'auto':    horizontal or vertical (book-grouped) list based on a threshold (default behavior)
    // 'expand':  always a vertical list grouped by book name
    'crossReferenceFormatDefault': 'auto',

    // When true, the originating ("from" / parent) reference is prepended, first, to each cross
    // reference link (single verse and "Open All"). When false, only the target references are shown.
    'crossReferenceLinkIncludeParent': false,

    // When true, cross reference links (individual and "Open All") open in a new browser tab.
    // When false (default), they open in the same window.
    'crossReferenceLinkNewTab': false,

    // Cache breaking on API calls
    // When true, a random parameter is appended to API GET requests to force a fresh fetch (bypasses browser/proxy cache).
    // When false (default), responses may be cached, improving performance for repeated identical requests.
    // Note: the random verse widget always breaks cache regardless of this setting.
    'disableCache': false,

    // User Config settings
    'saveUserSettings': false, // Whether to save user's settings to appear on next page load (saves to LocalStorage, not cookie)

    'omitUserLanguage': false, // If saving user settings, whether to exclude the user's selected Language

    'saveUserSettingsManual': false, // Whether to require user to save their settings manually (ie via a button)
                                     // Otherwise, settings will be saved automatically when changed

    'saveUserBibleSelections': false, // Whether to save user's selected Bibles with user settings           

    
    // Navigation Settings
    // Enable changing chapter and search page via horizontal touchscreen swipe gesture 
    "swipePageChapter": false,

    // Enable changing chapter and search page via horizontal arrow keys
    'arrowKeysPageChapter': false,

    // Enable changing chapter and search page via fade-in side buttons
    'sideSwipePageChapter': true,    

    // Hide side swipe buttons when navigation buttons are showing
    'sideSwipeHideWithNavigationButtons': true,

    // When sideSwipeHideWithNavigationButtons = true, use these to adjust values position where the buttons appear/disappear
    'sideSwipeNavHideThresholdTop': 0,  // pixels from navication buttons
    'sideSwipeNavHideThresholdBottom': 0, // pixels from navigation buttons

    // When sharing, whether to use the system share dialog (if available) or our generic share dialog
    // Options: 
    // 'never':  always use generic share dialog
    // 'mobile': use system share dialog on mobile, use generic share dialog on desktop
    // 'always': Always use system share dialog (if available), otherwise use generic share dialog (Experimental)
    // NOTE: System share dialog is ONLY available when the website is secure (HTTPS) 
    'useNavigationShare': 'never',

    // Time, in milliseconds, to wait after hovering before opening a hover dialog (ie Strongs)
    'hoverDelayThreshold': 500,

    // Click to open Strong's dialog
    // Whether clicking on Strong's number will open the dialog, otherwise clicking the link will search for the Strong's
    // Options: 
    //  'none': Clicking link always searches
    //  'mobile': Clicking link opens dialog for mobile devices only
    //  'always': Clicking link always opens dialog
    'strongsOpenClick': 'mobile',

    // When clicking the Strongs # opens the dialog, should we show a button to access the original search by Strongs # link?
    'strongsDialogSearchLink': false,

    // Default user setting for the Strong's dictionary, used until the user picks one in Settings.
    // Only applies when the API offers modern Strong's dictionaries.
    // Options:
    //  '_bible':    Use Bible Default - the dictionary for the Bible being read (default)
    //  '_language': Use Language Default - the dictionary for the current interface language
    //  A dictionary module, as listed in the API's Strong's volumes.  A module the API doesn't offer falls back to the language default.
    'strongsDictionaryDefault': '_bible',

    'historyLimit': 50, // Maximum number of history items.

    // Bookmarks
    'bookmarksEnable': true,  // Whether to enable the bookmark functionality

    'bookmarkLimit': 20, // Maximum number of bookmarks.


    // Include toggling to an 'advanced search' form
    // Some interfaces may force this to false
    // Also, this is disabled when formatButtonsToggle above is true
    'toggleAdvanced': false,  

    // Limit Search to Reference only if manually selected
    // Otherwise, search will automatically be limited by reference if a reference has been provided.
    'limitSearchManual': false,

    // Whether to include a link to the legacy User's Manual (English only) from the quick start dialog
    'legacyManual': false,
    
    // id of target HTML div tag            (string)
    
    'target': 'biblesupersearch_container',

    // Styles for form sections
    'formStyles': {
        // 'background-color': '#dddddd'
    },

    // URL of destination page
    // If specified, you will be redirected here after submitting form to see results.
    // You will need to have Bible SuperSearch on the destination page for this to work.
    // Destination Page MUST be on the same domain

    "destinationUrl" : null
};
