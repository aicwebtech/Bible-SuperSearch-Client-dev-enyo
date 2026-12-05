
var kind = require('enyo/kind');
var Model = require('enyo/Model');
var LocalStorageSource = require('../sources/LocalStorage');

module.exports = kind({
    name: 'UserConfig',
    kind: Model,
    source: LocalStorageSource,
    primaryKey: 'id',
    url: '', ///,
    
    attributes: {
        id: null,
                                // Configs used by the formatting buttons:
        paragraph: false,       //  - Paragraph render on or off
        copy: false,            //  - Render mode: copy if true, read if false
        single_verses: false,   //  - Force rendering as single verses
        passage: false,         //  - Force rendering as passages
        text_size: 0,           //  - Text size: translated to ...
        font: 'sans-serif',     //  - Font: serif, sans-serif, or monospace
        advanced_toggle: false, //  - (Classic interfaces): indicates if the advanced form is toggled to display
        parallel_search_error_suppress: false,
        locale: null,           // Language
        
        // Maps to paragraph and single verse flags 
        // Options: paragraph, passage, verse, verse_passage
        render_style: 'passage', 
        copy_render_style: 'paragraph', // Cache of render style from copy view
        read_render_style: 'paragraph', // Cache of render style from read view
        italics: true,
        strongs: true,
        strongs_dictionary: null, // Strong's dictionary: '_bible', '_language' or a module; null = admin default (strongsDictionaryDefault)
        red_letter: true,
        highlight: true,
        context_range: 5,
        page_limit: 30,
        copy_separate_line: false,
        copy_omit_extra_br: false,
        copy_abbr_book: false,
        copy_text_format: 'reference_text',
        copy_passage_format: 'reference_passage',
        copy_passage_verse_number: true,
        copy_preset: 'word_processor',
        copy_testament: false,
        crossReferencesShow: 'toggle',
        crossReferenceFormat: 'auto',
        bibles_selected: [], // Array of selected Bibles
    },

    getUrl: function() {
        // do something?
    }
});

