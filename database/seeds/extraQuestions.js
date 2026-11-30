export const extras={
'document-skeleton':{q:'Which attribute declares the document language?',o:['lang on html','charset on body','title on head','name on main'],a:0,e:'The lang attribute on html declares the primary language.'},
'headings-outline':{q:'Where should visual heading size be controlled?',o:['By skipping heading levels','With CSS','With a paragraph','With a list'],a:1,e:'Use semantic heading levels for structure and CSS for appearance.'},
'links-that-work':{q:'Which attribute identifies a fragment target?',o:['class','id','name on button','role'],a:1,e:'A fragment URL such as #pricing targets an element with the matching id.'},
'images-and-alt':{q:'Which image should usually not be lazy-loaded?',o:['A below-fold thumbnail','The main hero image','A footer icon','A hidden preview'],a:1,e:'The likely largest contentful paint image should be discoverable early.'},
'semantic-landmarks':{q:'What is the best fallback when no semantic element fits?',o:['Use article everywhere','Use a div','Use main repeatedly','Use footer'],a:1,e:'A div is appropriate when no semantic element accurately describes the content.'},
'labels-and-inputs':{q:'What does autocomplete=email help the browser do?',o:['Verify ownership','Suggest a stored email value','Encrypt the field','Send a message'],a:1,e:'Autocomplete tokens help browsers and password managers fill the right data.'},
'native-validation':{q:'What proves that a person controls an email address?',o:['type=email','required','Email verification','A placeholder'],a:2,e:'A verification link or code confirms access to the address.'},
'grouping-fields':{q:'Which control group benefits especially from fieldset and legend?',o:['Radio options answering one question','Decorative images','Navigation links','Headings'],a:0,e:'The legend provides context shared by the related radio controls.'},
'buttons-and-submit':{q:'Which button type is appropriate for toggling password visibility?',o:['submit','button','reset','menu'],a:1,e:'A non-submit action inside a form should declare type=button.'},
'accessible-errors':{q:'When is a useful time to validate a field?',o:['On every page load','On blur or submit','Before the user sees it','Only after account deletion'],a:1,e:'Validation should happen at a useful moment and not interrupt every keystroke.'},
'tables-for-data':{q:'What does scope=col indicate?',o:['A column header','A row total','A caption','A table footer'],a:0,e:'Scope col associates a header cell with its column.'},
'audio-video':{q:'Which element can associate captions with a video?',o:['track','source only','picture','figcaption'],a:0,e:'A track element can reference a captions file for media.'},
'metadata-sharing':{q:'What should a social preview image URL be?',o:['An authenticated private path','An absolute publicly fetchable URL','A CSS selector','A local filesystem path'],a:1,e:'Preview crawlers need to fetch the image without an authenticated session.'}
};
